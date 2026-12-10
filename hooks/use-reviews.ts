import { useEffect, useState } from 'react';
import { ReviewType, UserRole } from '@/api/models/enums';
import { UserReviewPaginationRequest } from '@/api/models/pagination';
import { userReviewApi } from '@/api/user-reviews';

export function useReviews(userRole: UserRole, userID?: number): typeof result {
  const initialReviewsParams: Partial<UserReviewPaginationRequest> = {
    page: 1,
    fromRole: userRole === UserRole.BERTH_OWNER ? ReviewType.GUEST : ReviewType.HOST,
    orderBy: 'created_at',
    desc: true,
    relations: ['booking.berth', 'user', 'text_translations'],
    perPage: 5,
    userID
  };
  const [params, setParams] = useState(initialReviewsParams);

  const {
    data: response,
    isFetching,
    isLoading
  } = userReviewApi.useSearchQuery(params as UserReviewPaginationRequest, {
    skip: !params.userID,
    refetchOnMountOrArgChange: true
  });

  const changeParams = (value: Partial<UserReviewPaginationRequest>): void => {
    setParams((currentValue) => ({ ...currentValue, ...value, page: 1 }));
  };

  const changePage = (page: number): void => {
    setParams((currentValue) => ({ ...currentValue, page }));
  };

  useEffect(() => {
    if (userID) {
      setParams((currentValue) => ({ ...currentValue, userID }));
    }
  }, [userID]);

  const result = {
    response,
    isFetching,
    isLoading,
    params,
    changeParams,
    changePage
  };

  return result;
}
