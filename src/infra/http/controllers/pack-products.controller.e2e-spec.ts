import { AppModule } from '@/infra/app.module'
import { PrismaService } from '@/infra/database/prisma/prisma.service'
import { INestApplication } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Test } from '@nestjs/testing'
import request from 'supertest'
import { makeUser } from 'test/factories/make-user'
import { randomUUID } from 'crypto'
import { UniqueEntityId } from '@/core/entities/unique-entity-id'

describe('Pack products (E2E)', () => {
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

  test('[POST] /pack', async () => {
    // Criando usuário para gerar token
    const user = makeUser({}, new UniqueEntityId(randomUUID()))
    const accessToken = jwt.sign({ sub: user.id.toString() })

    // Criando caixas no banco para testar
    await prisma.box.createMany({
      data: [
        { name: 'Pequena', length: 5, width: 5, height: 5 },
        { name: 'Media', length: 10, width: 10, height: 10 }
      ]
    })

    // Fazendo requisição
    const response = await request(app.getHttpServer())
      .post('/pack')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        products: [
          { name: 'Produto 1', dimensions: { length: 2, width: 2, height: 2 } },
          { name: 'Produto 2', dimensions: { length: 4, width: 4, height: 4 } },
        ]
      })

    expect(response.statusCode).toBe(200)
    expect(response.body).toHaveProperty('boxes')
    expect(response.body.boxes.length).toBeGreaterThan(0)
    expect(response.body.boxes[0]).toHaveProperty('boxName')
    expect(response.body.boxes[0]).toHaveProperty('products')
  })
})
