import { createEntityApi } from './entity-api';
import { Review } from './models/review';
import { UserReviewPaginationRequest } from './models/pagination';

export const userReviewApi = createEntityApi({
  entityName: 'userReviews',
  baseEndpoint: '/user-reviews',
  entityConstructor: Review,
  requestConstructor: UserReviewPaginationRequest,
  // reviews left *to* this user, so the collection is nested under the user resource
  searchUrl: (params) => `/user-reviews/${params.userID}/reviews-made-to-user`
});
