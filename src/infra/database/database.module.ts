import { Module } from '@nestjs/common'
import { PrismaService } from './prisma/prisma.service'
import { PrismaUserRepository } from './prisma/repositories/prisma-user-repository'
import { UserRepository } from '@/domain/identity/application/repositories/user-repository'
import { BoxRepository } from '@/domain/packaging/application/repositories/box-repository'
import { PrismaBoxRepository } from './prisma/repositories/prisma-box-repository'

@Module({
	providers: [
		PrismaService,
		{
			provide: UserRepository,
			useClass: PrismaUserRepository
		},
		{
			provide: BoxRepository,
			useClass: PrismaBoxRepository
		}
	],
	exports: [
		PrismaService,
		UserRepository,
		BoxRepository
	],
})
export class DatabaseModule {}