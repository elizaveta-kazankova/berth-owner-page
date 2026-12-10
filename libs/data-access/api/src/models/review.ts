import { Expose, Transform, Type } from 'class-transformer';
import { BaseEntity } from '../entity';
import { User } from './user';

export class Review extends BaseEntity {
  @Expose()
  public text?: string;

  @Expose()
  @Transform(({ value }) => Number(value) || 0)
  public rate?: number;

  @Expose({ name: 'created_at' })
  public createdAt?: string;

  @Expose()
  @Type(() => User)
  public user?: User;

  constructor(model: Partial<Review> = {}) {
    super(model);
    Object.assign(this, model);
  }
}
