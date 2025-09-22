import { Module } from '@nestjs/common'
import { CreateAccountController } from './controllers/create-account.controller'
import { AuthenticateController } from './controllers/authenticate.controller'
import { DatabaseModule } from '../database/database.module'
import { CreateUserUseCase } from '@/domain/identity/application/use-cases/create-user'
import { AuthenticateUserUseCase } from '@/domain/identity/application/use-cases/authenticate-user'
import { CryptographyModule } from '../cryptography/cryptography.module'
import { CreateBoxController } from './controllers/create-box.controller'
import { CreateBoxUseCase } from '@/domain/packaging/application/use-cases/create-box'
import { DeleteBoxController } from './controllers/delete-box.controller'
import { DeleteBoxUseCase } from '@/domain/packaging/application/use-cases/delete-box'
import { PackProductsController } from './controllers/pack-products.controller'
import { PackProductsUseCase } from '@/domain/packaging/application/use-cases/pack-products'


@Module({
	imports: [DatabaseModule, CryptographyModule],
	controllers: [
		CreateAccountController, 
		AuthenticateController, 
		CreateBoxController,
		DeleteBoxController,
		PackProductsController
	],
	providers: [
		CreateUserUseCase, 
		AuthenticateUserUseCase, 
		CreateBoxUseCase,
		DeleteBoxUseCase,
		PackProductsUseCase
	]
})

export class HttpModule{}