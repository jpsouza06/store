import { Body, Controller, HttpCode, Post, BadRequestException, UsePipes, NotFoundException } from '@nestjs/common'
import { ZodValidationPipe } from '@/infra/http/pipes/zod-validation-pipe'
import { z } from 'zod'
import { PackProductsUseCase } from '@/domain/packaging/application/use-cases/pack-products'
import { NoBoxAvailableError } from '@/domain/packaging/application/use-cases/errors/no-box-available'
import { ApiTags, ApiOperation, ApiResponse, ApiBody } from '@nestjs/swagger'
import { Public } from '@/infra/auth/public'
import { schemaPackRequest } from '../docs/swagger-box'

const packProductsBodySchema = z.object({
  products: z.array(
    z.object({
      name: z.string(),
      dimensions: z.object({
        length: z.number(),
        width: z.number(),
        height: z.number(),
      })
    })
  )
})

type PackProductsBodySchema = z.infer<typeof packProductsBodySchema>

@ApiTags('Box')
@Controller('/pack')
@Public()
export class PackProductsController {
  constructor(private packProducts: PackProductsUseCase) {}

  @Post()
  @HttpCode(200)
  @UsePipes(new ZodValidationPipe(packProductsBodySchema))
  @ApiBody({ ...schemaPackRequest })
  @ApiOperation({ summary: 'Pack products into boxes' })
  @ApiResponse({ status: 200, description: 'Products packed successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async handle(@Body() body: PackProductsBodySchema) {
    const result = await this.packProducts.execute({ products: body.products })

    if(result.isLeft()) {
      const error = result.value
    
      switch(error.constructor) {
      case NoBoxAvailableError:
        throw new NotFoundException(error.message)
      default:
        throw new BadRequestException(error.message)
      }
    }
    return result.value
  }
}
