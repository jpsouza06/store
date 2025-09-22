import { BadRequestException, Body, ConflictException, Controller, HttpCode, Post, UsePipes } from '@nestjs/common'
import { ZodValidationPipe } from '@/infra/http/pipes/zod-validation-pipe'
import { z } from 'zod'
import { CreateBoxUseCase } from '@/domain/packaging/application/use-cases/create-box'
import { ResourceAlreadyExists } from '@/core/erros/errors/resource-already-exists'
import { Public } from '@/infra/auth/public'
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { Box } from '@/domain/packaging/enterprise/entities/box'
import { schemaCreateResponseBadRequest, schemaCreateResponseConflict, schemaCreateResponseCreated } from '../docs/swagger-box'

const createBoxBodySchema = z.object({
	name: z.string(),
	length: z.string(),
	width: z.string(),
	height: z.string(),
})

type CreateBoxBodySchema = z.infer<typeof createBoxBodySchema>

@ApiTags('Box')
@Controller('/box')
export class CreateBoxController {
	constructor(
		private createBox: CreateBoxUseCase
	) {}

  @Post()
  @HttpCode(201)
	@UsePipes(
		new ZodValidationPipe(createBoxBodySchema)
	)
	@ApiOperation({ summary: 'Create Box' })
	@ApiBody({type: Box})
  @ApiResponse(schemaCreateResponseConflict)
	@ApiResponse(schemaCreateResponseCreated)
	@ApiResponse(schemaCreateResponseBadRequest)
	async handle(
		@Body() body: CreateBoxBodySchema
	) {
		const { name, length, width, height } = body

		const result = await this.createBox.execute({
			name,
			length,
			width, 
			height
		})

		if(result.isLeft()) {
			const error = result.value
		
			switch(error.constructor) {
			case ResourceAlreadyExists:
				throw new ConflictException(error.message)
			default:
				throw new BadRequestException(error.message)
			}
		}
		
		return
	}
}