import { Either, left, right } from '@/core/either'
import { Injectable } from '@nestjs/common'
import { Box } from '../../enterprise/entities/box'
import { BoxRepository } from '../repositories/box-repository'
import { ResourceAlreadyExists } from '@/core/erros/errors/resource-already-exists'
import Decimal from 'decimal.js'

interface CreateBoxUseCaseRequest {
  name: string
  length: string
  width: string
  height: string
}

type CreateBoxUseCaseResponse = Either<
  ResourceAlreadyExists,
  { box: Box }
>

@Injectable()
export class CreateBoxUseCase {
  constructor(private boxRepository: BoxRepository) {}

  async execute({
    name,
    length,
    width,
    height,
  }: CreateBoxUseCaseRequest): Promise<CreateBoxUseCaseResponse> {
    const boxAlreadyExists = await this.boxRepository.findByName(name)

    if (boxAlreadyExists) {
      return left(new ResourceAlreadyExists(`Box "${name}"`))
    }

    const box = Box.create({ 
      name,
      length: new Decimal(length),
      width: new Decimal(width),
      height: new Decimal(height),
    })

    await this.boxRepository.create(box)

    return right({ box })
  }
}
