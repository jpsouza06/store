import { InMemoryBoxRepository } from 'test/repositories/in-memory-box-repository'
import { DeleteBoxUseCase } from './delete-box'
import { makeBox } from 'test/factories/make-box'
import { ResourceNotFoundError } from '@/core/erros/errors/resource-not-found-error'

let inMemoryBoxRepository: InMemoryBoxRepository
let sut: DeleteBoxUseCase

describe('Delete Box', () => {
  beforeEach(() => {
    inMemoryBoxRepository = new InMemoryBoxRepository()
    sut = new DeleteBoxUseCase(inMemoryBoxRepository)
  })

  test('should be able to delete a box', async () => {
    const box = makeBox({ name: 'Caixa M' })
    await inMemoryBoxRepository.create(box)

    const result = await sut.execute({
      boxId: box.id.toString(),
    })

    expect(result.isRight()).toBe(true)
    expect(inMemoryBoxRepository.items).toHaveLength(0)
  })

  test('should not be able to delete a non-existing box', async () => {
    const result = await sut.execute({ boxId: 'fake-id' })

    expect(result.isLeft()).toBe(true)
    expect(result.value).toBeInstanceOf(ResourceNotFoundError)
  })
})
