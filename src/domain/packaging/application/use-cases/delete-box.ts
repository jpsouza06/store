import { Either, left, right } from '@/core/either'
import { Injectable } from '@nestjs/common'
import { BoxRepository } from '../repositories/box-repository'
import { ResourceNotFoundError } from '@/core/erros/errors/resource-not-found-error'

interface DeleteBoxUseCaseRequest {
  boxId: string
}

type DeleteBoxUseCaseResponse = Either<
  ResourceNotFoundError,
  null
>

@Injectable()
export class DeleteBoxUseCase {
  constructor(private boxRepository: BoxRepository) {}

  async execute({
    boxId,
  }: DeleteBoxUseCaseRequest): Promise<DeleteBoxUseCaseResponse> {
    const box = await this.boxRepository.findById(boxId)

    if (!box) {
      return left(new ResourceNotFoundError(`Box "${boxId}"`))
    }

    await this.boxRepository.delete(boxId)

    return right(null)
  }
}
