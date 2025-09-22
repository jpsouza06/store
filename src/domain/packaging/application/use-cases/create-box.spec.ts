import { CreateBoxUseCase } from './create-box'

import { ResourceAlreadyExists } from '@/core/erros/errors/resource-already-exists'
import { makeBox } from 'test/factories/make-box'
import { InMemoryBoxRepository } from 'test/repositories/in-memory-box-repository'

let inMemoryBoxRepository: InMemoryBoxRepository
let sut: CreateBoxUseCase

describe('Create Box', () => {
  beforeEach(() => {
    inMemoryBoxRepository = new InMemoryBoxRepository()
    sut = new CreateBoxUseCase(inMemoryBoxRepository)
  })

  test('should be able to create a box', async () => {
    const result = await sut.execute({
      name: 'Caixa M',
      length: '20',
      width: '15',
      height: '10',
    })

    expect(result.isRight()).toBe(true)
    expect(result.value).toEqual({
      box: inMemoryBoxRepository.items[0],
    })
  })

  test('should not be able to create a box with same name', async () => {
    const box = makeBox({ name: 'Caixa M' })
    await inMemoryBoxRepository.create(box)

    const result = await sut.execute({
      name: 'Caixa M',
      length: '20',
      width: '15',
      height: '10',
    })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ResourceAlreadyExists)
  })
})
