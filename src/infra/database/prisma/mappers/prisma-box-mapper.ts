import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { Box } from '@/domain/packaging/enterprise/entities/box'
import Decimal from 'decimal.js'
import { Prisma, Box as PrismaBox } from '@prisma/client'

export class PrismaBoxMapper {
	static toDomain(raw: PrismaBox): Box {
		return Box.create({
			name: raw.name,
			height: new Decimal(raw.height),
			length: new Decimal(raw.length),
			width: new Decimal(raw.width)
		}, new UniqueEntityId(raw.id))
	}

	static toPrisma(box: Box): Prisma.BoxUncheckedCreateInput {
		return {
			id: box.id.toString(),
			name: box.name,
			height: box.height.toNumber(),
			length: box.length.toNumber(),
			width: box.width.toNumber(),
		}
	}
}