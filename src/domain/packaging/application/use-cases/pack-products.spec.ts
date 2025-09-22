import { PackProductsUseCase } from './pack-products'
import { NoBoxAvailableError } from './errors/no-box-available'
import { InMemoryBoxRepository } from 'test/repositories/in-memory-box-repository'
import { makeBox } from 'test/factories/make-box'
import Decimal from 'decimal.js'

let inMemoryBoxRepository: InMemoryBoxRepository
let sut: PackProductsUseCase

describe('Pack Products Optimized', () => {
  beforeEach(() => {
    inMemoryBoxRepository = new InMemoryBoxRepository()
    sut = new PackProductsUseCase(inMemoryBoxRepository)
  })

  test('should pack multiple products into minimum number of boxes', async () => {
    await inMemoryBoxRepository.create(
      makeBox({ name: 'Caixa 1', height: new Decimal('20'), width: new Decimal('20'), length: new Decimal('20') })
    )

    await inMemoryBoxRepository.create(
      makeBox({ name: 'Caixa 2', height: new Decimal('50'), width: new Decimal('50'), length: new Decimal('50') })
    )

    await inMemoryBoxRepository.create(
      makeBox({ name: 'Caixa 3', height: new Decimal('100'), width: new Decimal('100'), length: new Decimal('100') })
    )
    
    const result = await sut.execute({
      products: [
        { name: 'PS5', dimensions: { width: 40, height: 10, length: 25 } },
        { name: 'Volante', dimensions: { width: 40, height: 30, length: 40  } },
        { name: 'Monitor', dimensions: { width: 30, height: 40, length: 40  } },
      ],
    })

    expect(result.isRight()).toBe(true)
    expect((result.value as { boxes: { boxName: string; products: string[] }[] }).boxes.length).toBeGreaterThanOrEqual(1)
    expect((result.value as { boxes: { boxName: string; products: string[] }[] }).boxes.flatMap(c => c.products)).toEqual(
      expect.arrayContaining(['PS5','Volante','Monitor'])
    )
  })

    test('should pack multiple products into many boxes', async () => {
    await inMemoryBoxRepository.create(
      makeBox({ name: 'Caixa 1', height: new Decimal('20'), width: new Decimal('20'), length: new Decimal('20') })
    )

    await inMemoryBoxRepository.create(
      makeBox({ name: 'Caixa 2', height: new Decimal('50'), width: new Decimal('50'), length: new Decimal('50') })
    )

    await inMemoryBoxRepository.create(
      makeBox({ name: 'Caixa 3', height: new Decimal('100'), width: new Decimal('100'), length: new Decimal('100') })
    )

    const result = await sut.execute({
      products: [
        { name: 'PS5', dimensions: { width: 50, height: 50, length: 50 } },
        { name: 'Volante', dimensions: { width: 50, height: 50, length: 50  } },
        { name: 'Monitor', dimensions: { width: 20, height: 20, length: 20  } },
      ],
    })
    console.log((result.value as { boxes: { boxName: string; products: string[] }[] }).boxes)
    expect(result.isRight()).toBe(true)
    expect((result.value as { boxes: { boxName: string; products: string[] }[] }).boxes.length).equal(3)
    expect((result.value as { boxes: { boxName: string; products: string[] }[] }).boxes.flatMap(c => c.products)).toEqual(
      expect.arrayContaining(['PS5','Volante','Monitor'])
    )
    expect((result.value as { boxes: { boxName: string; products: string[] }[] }).boxes.flatMap(c => c.boxName)).toEqual(
      expect.arrayContaining(['Caixa 1', 'Caixa 2', 'Caixa 2'])
    )
  })

  test('should return error if product does not fit any box', async () => {
    const result = await sut.execute({
      products: [
        { name: 'TV', dimensions: { width: 200, height: 200, length: 200 } },
      ],
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(NoBoxAvailableError)
  })
})
