'use client';

import { plainToInstance } from 'class-transformer';
import { Fragment, ReactElement } from 'react';
import { PlainData } from '@/api/fetch';
import { UserRole } from '@/api/models/enums';
import { User } from '@/api/models/user';
import { BerthsList, ReviewsList, UserInfoLayout, UserInfoMain } from '@/features/user-info';
import { useBerths } from '@/hooks/use-berths';
import { useReviews } from '@/hooks/use-reviews';
import { normalizeBerths, normalizeReviews } from './normalize';

export interface PublicBerthOwnerInfoProps {
  onContactPress: (recipientID: number, locale: string) => Promise<void> | void;
  prefetchedUser: PlainData;
  prefetchedBerthsResponse: PlainData;
  prefetchedReviewsResponse: PlainData;
}

export function PublicBerthOwnerInfo({
  onContactPress,
  prefetchedUser,
  prefetchedBerthsResponse,
  prefetchedReviewsResponse
}: PublicBerthOwnerInfoProps): ReactElement {
  const user = plainToInstance(User, prefetchedUser);
  const ownerID = user.id;

  const { response: berthsResponse, isFetching: areBerthsFetching, changePage: changeBerthsPage } = useBerths(ownerID);
  const {
    response: reviewsResponse,
    isFetching: areReviewsFetching,
    params,
    changeParams,
    changePage: changeReviewsPage
  } = useReviews(UserRole.BERTH_OWNER, ownerID);

  // The server component already fetched page 1 for the static HTML. RTK Query has no cache
  // entry on the first client render, so the prefetched payload stands in until it resolves —
  // that is what keeps pagination and sorting from flashing an empty list on hydration.
  const berths = berthsResponse ?? normalizeBerths(prefetchedBerthsResponse);
  const reviews = reviewsResponse ?? normalizeReviews(prefetchedReviewsResponse);

  return (
    <UserInfoLayout
      sidebar={<UserInfoMain user={user} role={UserRole.BERTH_OWNER} onContactPress={onContactPress} />}
      content={
        <Fragment>
          {berths && !user.isDeleted && (
            <BerthsList response={berths} isFetching={areBerthsFetching} changePage={changeBerthsPage} />
          )}
          {reviews && (
            <ReviewsList
              response={reviews}
              isFetching={areReviewsFetching}
              changePage={changeReviewsPage}
              changeParams={changeParams}
              params={params}
              overallRating={user.berthOwnerRating || 0}
            />
          )}
        </Fragment>
      }
      isDisabled={areBerthsFetching || areReviewsFetching}
    />
  );
}
