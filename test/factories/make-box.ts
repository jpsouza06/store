import { faker } from '@faker-js/faker'
import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { Box, BoxProps } from '@/domain/packaging/enterprise/entities/box'
import Decimal from 'decimal.js'

export function makeBox(
	override: Partial<BoxProps> = {},
	id?: UniqueEntityId,
) {
	const box = Box.create({
		name: faker.commerce.product() + " Box",
		height: new Decimal(faker.number.float({ min: 1, max: 100 })),
		width: new Decimal(faker.number.float({ min: 1, max: 100 })),
		length: new Decimal(faker.number.float({ min: 1, max: 100 })),
		...override
	},
	id,
	)

	return box
}