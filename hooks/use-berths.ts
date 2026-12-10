import { useEffect, useState } from 'react';
import { berthApi } from '@/api/berths';
import { getBerthOwnerBerthsParams } from '@/api/fetch';

export function useBerths(userID?: number): typeof result {
  const [page, setPage] = useState(1);
  const [ownerID, setOwnerID] = useState(userID);

  const params = getBerthOwnerBerthsParams(ownerID as number, page);

  const {
    data: response,
    isFetching,
    isLoading
  } = berthApi.useSearchQuery(params, {
    skip: !ownerID,
    refetchOnMountOrArgChange: true
  });

  const changePage = (nextPage: number): void => {
    setPage(nextPage);
  };

  useEffect(() => {
    if (userID) {
      setOwnerID(userID);
    }
  }, [userID]);

  const result = {
    response,
    isFetching,
    isLoading,
    changePage
  };

  return result;
}
