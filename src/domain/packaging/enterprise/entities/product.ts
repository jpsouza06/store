import { Entity } from '@/core/entities/entity'
import { UniqueEntityId } from '@/core/entities/unique-entity-id'
import { ApiProperty } from '@nestjs/swagger'
import Decimal from 'decimal.js'

export interface ProductProps {
  name: string
  height:  Decimal
	width:  Decimal
	length:  Decimal
}

export class Product extends Entity<ProductProps> {
	get name() {
		return this.props.name
	}
	get height() {
		return this.props.height
	}

	get width() {
		return this.props.width
	}
	
	get length() {
		return this.props.length
	}

	static create(
		props: ProductProps, 
		id?: UniqueEntityId
	) {
		const product = new Product(props, id)

		return product
	}

	get volume(): Decimal {
    return this.props.length.mul(this.props.width).mul(this.props.height)
  }
}