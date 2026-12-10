import { createEntityApi } from './entity-api';
import { Berth } from './models/berth';
import { BerthPaginationRequest } from './models/pagination';

export const berthApi = createEntityApi({
  entityName: 'berths',
  baseEndpoint: '/berths',
  entityConstructor: Berth,
  requestConstructor: BerthPaginationRequest
});
