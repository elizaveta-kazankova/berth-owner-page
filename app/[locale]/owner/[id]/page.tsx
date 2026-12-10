import { redirect } from 'next/navigation';
import { ReactElement } from 'react';
import { apiConfig } from '@/api/config';
import {
  fetchBerths,
  fetchUser,
  fetchUserReviews,
  getBerthOwnerBerthsParams,
  getBerthOwnerReviewsParams,
  PlainData
} from '@/api/fetch';
import { BerthPaginationRequest } from '@/api/models/pagination';
import { PublicBerthOwnerInfo } from '@/features/berth-owner-info';
import { redirect as redirectWithLocale } from '@/i18n/navigation';

interface BerthOwnerPageProps {
  params: Promise<{ id: string }>;
}

const REVALIDATE_SECONDS = 60 * 60 * 24;

async function getBerthOwnerData(ownerID: number): Promise<{
  user: PlainData;
  berthsResponse: PlainData;
  reviewsResponse: PlainData;
}> {
  const errorHandler = (): never => {
    redirect('/');
  };

  const requestInit = {
    revalidate: REVALIDATE_SECONDS,
    tags: [apiConfig.revalidateTag, `berth-owner-${ownerID}`]
  };

  try {
    const [user, berthsResponse, reviewsResponse] = await Promise.all([
      fetchUser(ownerID, requestInit),
      fetchBerths(getBerthOwnerBerthsParams(ownerID), requestInit),
      fetchUserReviews(getBerthOwnerReviewsParams(ownerID), requestInit)
    ]);

    return { user, berthsResponse, reviewsResponse };
  } catch {
    return errorHandler();
  }
}

/** Every owner who has at least one publicly listed berth gets a prerendered page. */
export async function generateStaticParams(): Promise<Array<{ id: string }>> {
  try {
    const berthsResponse = await fetchBerths(new BerthPaginationRequest({ page: 1, perPage: 100 }));

    const ownerIDs = new Set<number>(
      (berthsResponse.data ?? [])
        .map((berth: PlainData) => Number(berth.owner_id))
        .filter((ownerID: number) => Number.isFinite(ownerID))
    );

    return [...ownerIDs].map((ownerID) => ({ id: String(ownerID) }));
  } catch {
    // Nothing to prerender when the catalogue is unreachable; the pages are then rendered on
    // demand instead, which is the same outcome as an owner list that happens to be empty.
    return [];
  }
}

export default async function BerthOwnerPage({ params }: BerthOwnerPageProps): Promise<ReactElement> {
  const { id } = await params;
  const { user, berthsResponse, reviewsResponse } = await getBerthOwnerData(Number(id));

  const navigateToMessages = async (recipientID: number, locale: string): Promise<void> => {
    'use server';
    redirectWithLocale({ href: `/messages?recipientID=${recipientID}`, locale });
  };

  return (
    <PublicBerthOwnerInfo
      onContactPress={navigateToMessages}
      prefetchedUser={user}
      prefetchedBerthsResponse={berthsResponse}
      prefetchedReviewsResponse={reviewsResponse}
    />
  );
}
