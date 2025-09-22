import { BoxRepository } from '@/domain/packaging/application/repositories/box-repository'
import { Box } from '@/domain/packaging/enterprise/entities/box'
import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma.service'
import { PrismaBoxMapper } from '../mappers/prisma-box-mapper'

@Injectable()
export class PrismaBoxRepository implements BoxRepository {
  constructor(private prisma: PrismaService) {}

  async fetchAll(): Promise<Box[] | null> {
    const boxes = await this.prisma.box.findMany()

    if (!boxes || boxes.length === 0) {
      return null
    }

    return boxes.map(PrismaBoxMapper.toDomain)
  }

  async findByName(name: string): Promise<Box | null> {
    const box = await this.prisma.box.findUnique({
      where: { name },
    })

    if (!box) return null

    return PrismaBoxMapper.toDomain(box)
  }

  async findById(id: string): Promise<Box | null> {
    const box = await this.prisma.box.findUnique({
      where: { id },
    })

    if (!box) return null

    return PrismaBoxMapper.toDomain(box)
  }
  
  async create(box: Box): Promise<void> {
    const data = PrismaBoxMapper.toPrisma(box)

    await this.prisma.box.create({
      data,
    })
  }

  async delete(id: string): Promise<void> {
    await this.prisma.box.delete({
      where: { id },
    })
  }
}
