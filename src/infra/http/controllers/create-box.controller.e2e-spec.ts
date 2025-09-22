import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { AppModule } from '@/infra/app.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { INestApplication } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Test } from '@nestjs/testing'
import { randomUUID } from 'crypto'
import request from 'supertest'
import { makeUser } from 'test/factories/make-user'

describe('Create box (E2E)', () => {
	let app: INestApplication
	let prisma: PrismaService
	let jwt: JwtService

	beforeAll(async () => {
		const moduleRef = await Test.createTestingModule({
			imports: [AppModule],
		}).compile()

		app = moduleRef.createNestApplication()

		prisma = moduleRef.get(PrismaService)
		jwt = moduleRef.get(JwtService)

		await app.init()
	})

	afterAll(async () => {
		await app.close()
	})
  
	test('[POST] /box', async () => {
		const user = makeUser({}, new UniqueEntityId(randomUUID()))
	const accessToken = jwt.sign({ sub: user.id.toString() })

		const response = await request(app.getHttpServer())
			.post('/box')
			.set('Authorization', `Bearer ${accessToken}`)
			.send({
			name: 'Caixa 1',
			width: '5',
			length: '5',
			height: '5'
		})  

		expect(response.statusCode).toBe(201)

		const boxOnDatabase = await prisma.box.findUnique({
			where: {
				name: 'Caixa 1',
			}
		})

		expect(boxOnDatabase).toBeTruthy()
	})
})