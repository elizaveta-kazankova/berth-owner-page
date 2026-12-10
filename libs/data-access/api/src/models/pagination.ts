import { Expose } from 'class-transformer';
import { Pagination, PaginationRequest } from '../entity';
import { ReviewType } from './enums';

export class BerthPaginationRequest extends PaginationRequest {
  @Expose({ name: 'owner_id' })
  public ownerID?: number;

  @Expose({ name: 'image_content_size_width' })
  public imageContentSizeWidth?: number;

  @Expose({ name: 'image_content_size_height' })
  public imageContentSizeHeight?: number;

  constructor(request: Partial<BerthPaginationRequest> = {}) {
    super(request);
    Object.assign(this, request);
  }
}

/** Pagination meta block for berth searches. Same shape as the base pagination for now. */
export class BerthMeta extends Pagination {}

export class UserReviewPaginationRequest extends PaginationRequest {
  @Expose({ name: 'user_id' })
  public userID?: number;

  @Expose({ name: 'from_role' })
  public fromRole?: ReviewType;

  constructor(request: Partial<UserReviewPaginationRequest> = {}) {
    super(request);
    Object.assign(this, request);
  }
}
