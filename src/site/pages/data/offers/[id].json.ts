import type { Offer } from '../../../../core/schema.ts';
import { site } from '../../../lib/site.ts';

export const getStaticPaths = () => site.offers.map((offer) => ({ params: { id: offer.id }, props: { offer } }));
export const GET = ({ props }: { props: { offer: Offer } }) => new Response(`${JSON.stringify(props.offer, null, 2)}\n`);
