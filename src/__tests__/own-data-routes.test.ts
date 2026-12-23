import { ownDataRoutes } from './helpers/own-data';

ownDataRoutes([
  { name: 'GET legend/profile', load: async () => (await import('@/app/api/bff/legend/profile/route')).GET, publicHalf: true },
  { name: 'PATCH legend/visibility', method: 'PATCH', body: { visibility: 'PRIVATE' }, load: async () => (await import('@/app/api/bff/legend/visibility/route')).PATCH },
], (url) => ({ data: url.includes('/visibility') ? { visibility: 'PRIVATE' } : { profile: { owner: 'x', showcase: true } } }));
