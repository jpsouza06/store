import { Box } from '../../enterprise/entities/box'

export abstract class BoxRepository {
  abstract fetchAll(): Promise<Box[] | null>
  abstract findByName(name: string): Promise<Box | null>
  abstract findById(id: string): Promise<Box | null>
  abstract create(box: Box): Promise<void>
  abstract delete(id: string): Promise<void>
}