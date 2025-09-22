import { 
  Controller, 
  Delete, 
  HttpCode, 
  NotFoundException, 
  Param 
} from '@nestjs/common'
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger'
import { DeleteBoxUseCase } from '@/domain/packaging/application/use-cases/delete-box'
import { ResourceNotFoundError } from '@/core/erros/errors/resource-not-found-error'
import { schemaDeleteResponseCreated } from '../docs/swagger-box'

@ApiTags('Box')
@Controller('/box')
export class DeleteBoxController {
  constructor(private deleteBox: DeleteBoxUseCase) {}

  @Delete(':id')
  @HttpCode(204)
  @ApiOperation({ summary: 'Delete Box by ID' })
  @ApiResponse(schemaDeleteResponseCreated)
  @ApiResponse({ status: 404, description: 'Box not found' })
  async handle(@Param('id') boxId: string) {
    const result = await this.deleteBox.execute({ boxId })

    if (result.isLeft()) {
      const error = result.value

      switch (error.constructor) {
        case ResourceNotFoundError:
          throw new NotFoundException(error.message)
        default:
          throw new NotFoundException(error.message)
      }
    }

    return
  }
}
