import { UseCaseError } from '@/core/erros/use-case-error'

export class NoBoxAvailableError extends Error implements UseCaseError {
	constructor() {
		super('Product does not fit in any available box.')
	}
}