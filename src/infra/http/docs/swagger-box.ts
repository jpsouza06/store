import { ApiResponseOptions, ApiBodyOptions } from '@nestjs/swagger'

export const schemaCreateResponseCreated: ApiResponseOptions = {
	status: 201, 
	description: 'Created',
}

export const schemaDeleteResponseCreated: ApiResponseOptions = {
	status: 204, 
	description: 'Deleted',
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
		message: 'Name "test" already exists.',
		error: 'Conflict',
		statusCode: 409
	}
}


export const schemaPackRequest: ApiBodyOptions = {
  description: 'Request to pack products into boxes',
  schema: {
    type: 'object',
    properties: {
      products: {
        type: 'array',
        items: {
          type: 'object',
          properties: {
            name: { type: 'string', example: 'Product 1' },
            dimensions: {
              type: 'object',
              properties: {
                length: { type: 'number', example: 10 },
                width: { type: 'number', example: 10 },
                height: { type: 'number', example: 5 },
              },
            },
          },
        },
      },
    },
    example: {
      products: [
        {
          name: 'Product 1',
          dimensions: { length: 10, width: 10, height: 5 },
        },
        {
          name: 'Product 2',
          dimensions: { length: 5, width: 5, height: 5 },
        },
      ],
    },
  },
}