import { Expose, Transform, Type } from 'class-transformer';
import { BaseEntity } from '../entity';

export class Media extends BaseEntity {
  @Expose()
  public link?: string;

  constructor(model: Partial<Media> = {}) {
    super(model);
    Object.assign(this, model);
  }
}

export class User extends BaseEntity {
  @Expose({ name: 'first_name' })
  public firstName?: string;

  @Expose({ name: 'last_name' })
  public lastName?: string;

  @Expose()
  @Type(() => Media)
  public avatar?: Media;

  @Expose({ name: 'berth_owner_rating' })
  @Transform(({ value }) => Number(value) || 0)
  public berthOwnerRating?: number;

  @Expose({ name: 'boat_owner_rating' })
  @Transform(({ value }) => Number(value) || 0)
  public boatOwnerRating?: number;

  @Expose({ name: 'reviews_received_for_berths' })
  @Transform(({ value }) => Number(value) || 0)
  public berthsReviewsCount?: number;

  @Expose({ name: 'is_deleted' })
  public isDeleted?: boolean;

  public get fullName(): string {
    return [this.firstName, this.lastName].filter(Boolean).join(' ');
  }

  constructor(model: Partial<User> = {}) {
    super(model);
    Object.assign(this, model);
  }
}
