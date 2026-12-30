import { dataset } from '../../lib/site.ts';

export const GET = () => new Response(JSON.stringify(dataset));
