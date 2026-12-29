import { XMLParser } from 'fast-xml-parser';
import { decodeEntities, htmlToText } from './text.js';

export interface Post {
  title: string;
  link: string;
  summary: string;
  category: string;
  /** 본문의 첫 이미지 URL (없으면 null) */
  imageUrl: string | null;
  publishedAt: Date | null;
}

export interface Blog {
  name: string;
  title: string;
  host: string;
  posts: Post[];
}

export class BlogNotFoundError extends Error {}

/** 티스토리 블로그 아이디: 영문·숫자·하이픈 */
const NAME_RE = /^[a-z0-9](?:[a-z0-9-]{0,30}[a-z0-9])?$/i;

export function isValidName(name: string): boolean {
  return NAME_RE.test(name);
}

const parser = new XMLParser({
  ignoreAttributes: true,
  // 티스토리 RSS 본문은 HTML이 통째로 이스케이프돼 있어 엔티티가 수천 개다.
  // 파서의 엔티티 처리(개수 제한 1000개)를 끄고 직접 디코딩한다.
  processEntities: false,
  isArray: (tagName) => tagName === 'item' || tagName === 'category',
});

function str(v: unknown): string {
  if (v == null) return '';
  if (typeof v === 'string') return v;
  if (typeof v === 'number') return String(v);
  if (typeof v === 'object' && '#text' in (v as Record<string, unknown>)) {
    return str((v as Record<string, unknown>)['#text']);
  }
  return '';
}

function firstImage(html: string): string | null {
  const m = html.match(/<img\b[^>]*?\ssrc=["']([^"']+)["']/i);
  if (!m) return null;
  const url = decodeEntities(m[1]).trim();
  return /^https?:\/\//i.test(url) ? url.replace(/^http:/i, 'https:') : null;
}

function feedText(value: unknown): string {
  // RSS의 XML 이스케이프를 푼 뒤 티스토리 텍스트의 HTML 엔티티를 푼다.
  return decodeEntities(decodeEntities(str(value))).trim();
}

/** "개발/Spring" 같은 계층 카테고리는 마지막 칸만 */
function shortCategory(raw: string): string {
  const parts = raw.split('/').map((s) => s.trim()).filter(Boolean);
  return parts[parts.length - 1] ?? '';
}

export function parseFeed(xml: string, name: string): Blog {
  const doc = parser.parse(xml);
  const channel = doc?.rss?.channel;
  if (!channel) throw new BlogNotFoundError('RSS 형식이 아닙니다');

  const items: unknown[] = Array.isArray(channel.item) ? channel.item : [];
  const posts: Post[] = items.map((raw) => {
    const it = raw as Record<string, unknown>;
    const html = decodeEntities(str(it.description));
    const categories = Array.isArray(it.category) ? it.category.map(feedText) : [];
    const date = new Date(str(it.pubDate));
    return {
      title: feedText(it.title) || '(제목 없음)',
      link: decodeEntities(str(it.link)).trim(),
      summary: htmlToText(html),
      category: shortCategory(categories[0] ?? ''),
      imageUrl: firstImage(html),
      publishedAt: Number.isNaN(date.getTime()) ? null : date,
    };
  });

  return {
    name,
    title: feedText(channel.title),
    host: `${name}.tistory.com`,
    posts,
  };
}

/** 티스토리 응답이 가끔 늦어서 넉넉히 기다린다 */
const TIMEOUT_MS = 20_000;
/** 다음 시도 전 대기 시간. 개수 + 1이 총 시도 횟수 */
const RETRY_DELAYS_MS = [3_000, 10_000];

async function fetchFeed(name: string): Promise<string> {
  const res = await fetch(`https://${name}.tistory.com/rss`, {
    headers: { 'User-Agent': 'tistory-readme-card', Accept: 'application/rss+xml, application/xml, text/xml' },
    redirect: 'follow',
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  // 없는 블로그 같은 4xx는 다시 시도해도 같으므로 바로 끝낸다 (429는 재시도)
  if (res.status >= 400 && res.status < 500 && res.status !== 429) {
    throw new BlogNotFoundError(`RSS 응답 ${res.status}`);
  }
  if (!res.ok) throw new Error(`RSS 응답 ${res.status}`);
  return res.text();
}

export async function fetchBlog(name: string, retryDelays: number[] = RETRY_DELAYS_MS): Promise<Blog> {
  for (let attempt = 0; ; attempt++) {
    try {
      return parseFeed(await fetchFeed(name), name);
    } catch (err) {
      if (err instanceof BlogNotFoundError || attempt >= retryDelays.length) throw err;
      console.warn(`RSS 읽기 실패 (${attempt + 1}/${retryDelays.length + 1}), 다시 시도합니다: ${err}`);
      await new Promise((resolve) => setTimeout(resolve, retryDelays[attempt]));
    }
  }
}

/** 한국 시간 기준 날짜 */
export function formatDate(d: Date | null, short = false): string {
  if (!d) return '';
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(d);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  return short ? `${get('month')}.${get('day')}` : `${get('year')}.${get('month')}.${get('day')}`;
}
