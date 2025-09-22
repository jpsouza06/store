import { Either, left, right } from '@/core/either'
import { UserRepository } from '../repositories/user-repository'
import { User } from '../../enterprise/entities/user'
import { Injectable } from '@nestjs/common'
import { ResourceAlreadyExists } from '@/core/erros/errors/resource-already-exists'
import { HashGenerator } from '../cryptography/hash-generator'

interface CreateUserUseCaseRequest {
  name: string
  email: string
  password: string
}

type CreateUserUseCaseResponse = Either<
	ResourceAlreadyExists,
   {
      user: User
   }
>

@Injectable()
export class CreateUserUseCase {
	constructor(
    private usersRepository: UserRepository,
		private hashGenerator: HashGenerator
	) {}
	async execute  (
		{
			name,
			email,
			password
		}: CreateUserUseCaseRequest
	): Promise<CreateUserUseCaseResponse> {
		const userWithSameEmail = await this.usersRepository.findByEmail(email)

		if(userWithSameEmail) {
			return left(new ResourceAlreadyExists(`User "${email}"`))
		}

		const hashedPassword = await this.hashGenerator.hash(password)

		const user = User.create({
			name,
			email,
			password : hashedPassword  
		})

		await this.usersRepository.create(user)

		return right({
			user,
		})
	}
}