import { Either, left, right } from '@/core/either'
import { Injectable } from '@nestjs/common'
import { NoBoxAvailableError } from './errors/no-box-available'
import { Product } from '../../enterprise/entities/product'
import Decimal from 'decimal.js'
import { BoxRepository } from '../repositories/box-repository'

interface PackProductsUseCaseRequest {
  products: {
    name: string
    dimensions: {
      height: number
      width: number
      length: number
    }
  }[]
}

type PackProductsUseCaseResponse = Either<
  NoBoxAvailableError,
  {
    boxes: {
      boxName: string
      products: string[]
    }[]
  }
>

@Injectable()
export class PackProductsUseCase {
  constructor(private boxRepository: BoxRepository) {}

  async execute({
    products,
  }: PackProductsUseCaseRequest): Promise<PackProductsUseCaseResponse> {
    if (!products || products.length === 0) {
      return left(new NoBoxAvailableError())
    }

    const availableBoxes = await this.boxRepository.fetchAll()

    if (!availableBoxes || availableBoxes.length === 0 ) {
      return left(new NoBoxAvailableError())
    }
    
    const domainProducts = products.map((p) =>
      Product.create({
        name: p.name,
        height: new Decimal(p.dimensions.height),
        width: new Decimal(p.dimensions.width),
        length: new Decimal(p.dimensions.length),
      }),
    )

    const result: { boxName: string; products: string[] }[] = []
    let remainingProducts = [...domainProducts]

    // Ordena caixas do menor volume para o maior
    const sortedBoxes = availableBoxes.sort(
      (a, b) => a.volume.toNumber() - b.volume.toNumber(),
    )

    while (remainingProducts.length > 0) {
      let packed = false

      // Tenta encaixar em cada caixa disponível
      for (const box of sortedBoxes) {
        const fitProducts: Product[] = []
        let remainingVolume = box.volume

        // Tenta colocar produtos até caber no volume da caixa
        for (const product of remainingProducts) {
          if (product.volume.lte(remainingVolume)) {
            fitProducts.push(product)
            remainingVolume = remainingVolume.sub(product.volume)
          }
        }

        if (fitProducts.length > 0) {
          result.push({
            boxName: box.name,
            products: fitProducts.map((p) => p.name),
          })

          // remove produtos embalados da lista restante
          remainingProducts = remainingProducts.filter(
            (p) => !fitProducts.includes(p),
          )

          packed = true
          break
        }
      }

      if (!packed) {
        return left(new NoBoxAvailableError())
      }
    }

    return right({ boxes: result })
  }
}
