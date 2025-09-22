import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { AppModule } from '@/infra/app.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { INestApplication } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Test } from '@nestjs/testing'
import { randomUUID } from 'crypto'
import request from 'supertest'
import { makeUser } from 'test/factories/make-user'

describe('Delete box (E2E)', () => {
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

  test('[DELETE] /box/:id', async () => {
		const user = makeUser({}, new UniqueEntityId(randomUUID()))
		const accessToken = jwt.sign({ sub: user.id.toString() })

    const box = await prisma.box.create({
      data: {
        id: 'box-1',
        name: 'Caixa para deletar',
        width: 10,
        height: 10,
        length: 10,
      },
    })

    const response = await request(app.getHttpServer())
      .delete(`/box/${box.id}`)
			.set('Authorization', `Bearer ${accessToken}`)

    expect(response.statusCode).toBe(204)

    const boxOnDatabase = await prisma.box.findUnique({
      where: { id: box.id },
    })

    expect(boxOnDatabase).toBeNull()
  })

  test('[DELETE] /box/:id - not found', async () => {
		const user = makeUser({}, new UniqueEntityId(randomUUID()))
		const accessToken = jwt.sign({ sub: user.id.toString() })

    const response = await request(app.getHttpServer())
      .delete('/box/non-existent-id')
			.set('Authorization', `Bearer ${accessToken}`)

    expect(response.statusCode).toBe(404)
  })
})
