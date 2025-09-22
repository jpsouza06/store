import { ApiResponseOptions } from '@nestjs/swagger'

export const schemaCreateResponseCreated: ApiResponseOptions = {
	status: 201, 
	description: 'Created',
}

export const schemaCreateResponseBadRequest: ApiResponseOptions = {
	status: 400, 
	description: 'Bad Request',
	example: {
		message: 'Bad Request',
		error: 'Bad Request',
		statusCode: 400
	}
}

export const schemaCreateResponseConflict: ApiResponseOptions = {
	status: 409, 
	description: 'Conflict',
	example: {
		message: 'User "teste@email.com" already exists.',
		error: 'Conflict',
		statusCode: 409
	}
}
