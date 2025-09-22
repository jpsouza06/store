import { BoxRepository } from '@/domain/packaging/application/repositories/box-repository'
import { Box } from '@/domain/packaging/enterprise/entities/box'

export class InMemoryBoxRepository implements BoxRepository {
	public items: Box[] = []

	constructor() {}
	async fetchAll() {
		return this.items
	}

	async findById(id: string) {
		const box = this.items.find(box => box.id.toString() === id)

		if(!box) {
			return null
		}

		return box
	}

	async findByName(name: string) {
		const box = this.items.find(box => box.name == name)

		if(!box) {
			return null
		}

		return box
	}

	async save(box: Box) {
		const itemIndex = this.items.findIndex((item) => item.id === box.id)

		this.items[itemIndex] = box
	}

	async delete(id: string) {
		const itemIndex = this.items.findIndex((item) => item.id.toString() === id)

		this.items.splice(itemIndex, 1)
	}

	async create(box: Box) {
		this.items.push(box)
	}
}