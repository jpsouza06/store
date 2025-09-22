import { Entity } from '@/core/entities/entity'
import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { ApiProperty } from '@nestjs/swagger'
import Decimal from 'decimal.js'

export interface BoxProps {
  name: string
  height:  Decimal
	width:  Decimal
	length:  Decimal
	updatedAt?: Date | null
}

export class Box extends Entity<BoxProps> {
	@ApiProperty({ example: 'Box 1', description: 'Box name' })
	get name() {
		return this.props.name
	}

	@ApiProperty({ example: '30.00', description: 'Box height', type: String })
	get height() {
		return this.props.height
	}

	@ApiProperty({ example: '40.00', description: 'Box width', type: String })
	get width() {
		return this.props.width
	}
	
	@ApiProperty({ example: '10.00', description: 'Box length', type: String })
	get length() {
		return this.props.length
	}

	set height(value: Decimal) {
		this.props.height = value
		this.touch()
	}

	set width(value: Decimal) {
		this.props.width = value
		this.touch()
	}

	set length(value: Decimal) {
		this.props.length = value
		this.touch()
	}

	private touch() {
		this.props.updatedAt = new Date()
	}


	static create(
		props: BoxProps, 
		id?: UniqueEntityId
	) {
		const box = new Box(props, id)

		return box
	}

	get volume(): Decimal {
    return this.props.length.mul(this.props.width).mul(this.props.height)
  }
}