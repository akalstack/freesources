/**
 * Fetches provider icons once, so the site can serve its own copies: npm run icons [-- "Provider name"]
 * The order is: the icon the provider's own site declares, then the address given here.
 * A direct address is a brand file, the provider's own GitHub account picture, or Simple Icons (CC0).
 * An icon is only resized. Look at every new one before you commit it.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

/** The provider as written in data/offers, its own site, and a direct address when the site's own icon is missing or unfit. */
const SOURCES: [provider: string, site: string, direct?: string][] = [
  ['Amazon Web Services', 'https://aws.amazon.com/'], ['AssemblyAI', 'https://www.assemblyai.com/', 'https://github.com/AssemblyAI.png?size=128'], ['Okta', 'https://auth0.com/'],
  ['Microsoft', 'https://www.microsoft.com/en-us/', 'https://github.com/microsoft.png?size=128'], ['Backblaze', 'https://www.backblaze.com/'], ['Better Stack', 'https://betterstack.com/'],
  ['Brave', 'https://brave.com/'], ['Brevo', 'https://www.brevo.com/'], ['Cartesia', 'https://cartesia.ai/'], ['Cerebras', 'https://www.cerebras.ai/'],
  ['CircleCI', 'https://circleci.com/'], ['Clerk', 'https://clerk.com/', 'https://github.com/clerk.png?size=128'], ['Cloudflare', 'https://www.cloudflare.com/', 'https://cdn.simpleicons.org/cloudflare'], ['Cockroach Labs', 'https://www.cockroachlabs.com/'],
  ['Cohere', 'https://cohere.com/'], ['Convex', 'https://www.convex.dev/', 'https://cdn.simpleicons.org/convex'], ['Deepgram', 'https://deepgram.com/'], ['Deno', 'https://deno.com/', 'https://github.com/denoland.png?size=128'],
  ['ElevenLabs', 'https://elevenlabs.io/'], ['Exa', 'https://exa.ai/'], ['Google', 'https://about.google/'], ['Firecrawl', 'https://www.firecrawl.dev/'],
  ['Fly.io', 'https://fly.io/'], ['GitHub', 'https://github.com/'], ['GitLab', 'https://about.gitlab.com/'], ['Grafana Labs', 'https://grafana.com/'],
  ['Groq', 'https://groq.com/'], ['Hugging Face', 'https://huggingface.co/', 'https://huggingface.co/front/assets/huggingface_logo-noborder.svg'], ['Jina AI', 'https://jina.ai/'], ['Kilo', 'https://kilo.ai/'],
  ['Sinch Mailgun', 'https://www.mailgun.com/'], ['Mistral AI', 'https://mistral.ai/', 'https://github.com/mistralai.png?size=128'], ['Modal', 'https://modal.com/'], ['MongoDB', 'https://www.mongodb.com/', 'https://github.com/mongodb.png?size=128'],
  ['Neon', 'https://neon.com/'], ['Netlify', 'https://www.netlify.com/'], ['NVIDIA', 'https://www.nvidia.com/en-us/', 'https://github.com/NVIDIA.png?size=128'], ['OpenCode', 'https://opencode.ai/'],
  ['OpenRouter', 'https://openrouter.ai/'], ['Oracle', 'https://www.oracle.com/', 'https://github.com/oracle.png?size=128'], ['OVHcloud', 'https://www.ovhcloud.com/en/'], ['Pinecone', 'https://www.pinecone.io/', 'https://github.com/pinecone-io.png?size=128'],
  ['PostHog', 'https://posthog.com/'], ['ActiveCampaign Postmark', 'https://postmarkapp.com/'], ['Qdrant', 'https://qdrant.tech/'], ['Railway', 'https://railway.com/'],
  ['Render', 'https://render.com/'], ['Resend', 'https://resend.com/'], ['Samudra Corporation', ''], ['Sentry', 'https://sentry.io/welcome/', 'https://github.com/getsentry.png?size=128'],
  ['Supabase', 'https://supabase.com/'], ['Tavily', 'https://www.tavily.com/'], ['Tigris Data', 'https://www.tigrisdata.com/', 'https://github.com/tigrisdata.png?size=128'], ['Turso', 'https://turso.tech/', 'https://github.com/tursodatabase.png?size=128'],
  ['Upstash', 'https://upstash.com/'], ['Vercel', 'https://vercel.com/'], ['WorkOS', 'https://workos.com/'], ['Z.ai', 'https://z.ai/'],
];
const FOLDER = 'src/site/public/icons';
const LIST = 'src/site/icons.json';
const SIZE = 96;
/** These fill their square to the edge but have no background of their own. */
const NEEDS_SPACE = ['Microsoft', 'Jina AI'];

export interface ProviderIcon { file: string; /** The picture has its own background, so it needs no space around it */ fills?: true; from: string }

const get = async (url: string) => {
  const res = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (compatible; icon-fetch)' }, signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return { url: res.url, body: Buffer.from(await res.arrayBuffer()) };
};

function declared(page: string, base: string): string[] {
  const attribute = (tag: string, name: string) => tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'))?.slice(1).find(Boolean) ?? '';
  const found: { url: string; score: number }[] = [];
  for (const [tag] of page.matchAll(/<link\b[^>]{1,2000}>/gi)) {
    const [rel, href] = [attribute(tag, 'rel').toLowerCase(), attribute(tag, 'href').replace(/&amp;/g, '&')];
    if (!/(^|\s)(icon|apple-touch-icon(-precomposed)?)(\s|$)/.test(rel) || !href || href.startsWith('data:') || !URL.canParse(href, base)) continue;
    const size = parseInt(attribute(tag, 'sizes')) || 0;
    const svg = /\.svg(\?|$)|svg/i.test(href + attribute(tag, 'type'));
    found.push({ url: new URL(href, base).href, score: rel.includes('apple') ? 200 : svg ? 190 : /\.ico(\?|$)/i.test(href) ? 0 : Math.min(size, 180) || 40 });
  }
  return [...new Set(found.filter((f) => f.score).sort((a, b) => b.score - a.score).map((f) => f.url))];
}

async function draw(body: Buffer): Promise<{ webp: Buffer; fills: boolean }> {
  const { format, width = 0, height = 0 } = await sharp(body).metadata();
  if (Math.min(width, height) < 48 && format !== 'svg') throw new Error('too small');
  const drawn = sharp(body, format === 'svg' ? { density: Math.min(2400, (72 * 256) / Math.max(width, height)) } : {}).ensureAlpha();
  const cut = await drawn.trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 5 }).png().toBuffer();
  const square = sharp(cut).resize(SIZE, SIZE, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } });
  const rgba = await square.clone().raw().toBuffer();
  let filled = 0;
  for (let i = 3; i < rgba.length; i += 4) if (rgba[i]! > 127) filled++;
  return { webp: await square.webp({ quality: 86, alphaQuality: 90 }).toBuffer(), fills: filled / (SIZE * SIZE) > 0.85 };
}

mkdirSync(FOLDER, { recursive: true });
const list: Record<string, ProviderIcon> = existsSync(LIST) ? JSON.parse(readFileSync(LIST, 'utf8')) : {};
const only = process.argv[2];
await Promise.all(SOURCES.filter(([provider]) => !only || provider === only).map(async ([provider, site, direct]) => {
  try {
    const urls = direct ? [direct] : site ? await get(site).then((page) => declared(page.body.toString('utf8'), page.url)) : [];
    for (const url of urls) {
      const drawn = await get(url).then((r) => draw(r.body)).catch(() => null);
      if (!drawn) continue;
      const file = `${provider.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.webp`;
      writeFileSync(`${FOLDER}/${file}`, drawn.webp);
      list[provider] = { file, ...(drawn.fills && !NEEDS_SPACE.includes(provider) ? { fills: true as const } : {}), from: url };
      return;
    }
    console.log(`${provider}: no usable icon, so the site shows letters`);
  } catch (error) { console.log(`${provider}: ${(error as Error).message}`); }
}));
writeFileSync(LIST, `${JSON.stringify(Object.fromEntries(Object.entries(list).sort(([a], [b]) => a.localeCompare(b, 'en'))), null, 2)}\n`);
console.log(`${Object.keys(list).length} icons in ${FOLDER}/`);
