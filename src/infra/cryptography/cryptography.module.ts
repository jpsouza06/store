import { Encrypter } from '@/domain/identity/application/cryptography/encrypter'
import { Module } from '@nestjs/common'
import { JwtEncrypter } from './jwt.encrypter'
import { HashComparer } from '@/domain/identity/application/cryptography/hash-comparer'
import { BcryptHasher } from './bcrypt-hasher'
import { HashGenerator } from '@/domain/identity/application/cryptography/hash-generator'

@Module({
	providers: [
		{
			provide: Encrypter,
			useClass: JwtEncrypter
		},
		{
			provide: HashComparer,
			useClass: BcryptHasher
		},
		{
			provide: HashGenerator,
			useClass: BcryptHasher
		}
	],
	exports: [Encrypter, HashComparer, HashGenerator]
})

export class CryptographyModule {}