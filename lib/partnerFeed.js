import {mongooseConnect} from "@/lib/mongoose";
import {Partner, ensureDefaultPartner} from "@/models/Partner";

const SOURCES = [
  { type: "fit_package", limit: 4 },
  { type: "group_package", limit: 4 },
];

const TTL = 10 * 60 * 1000;
let cache = { at: 0, trips: null };

function decode(value) {
  return String(value || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&hellip;/gi, "…")
    .replace(/&ndash;|&#8211;/gi, "–")
    .replace(/&mdash;|&#8212;/gi, "—")
    .replace(/&rsquo;|&lsquo;|&#8217;|&#8216;|&apos;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => {
      const number = Number(code);
      return number > 0 && number < 0x110000 ? String.fromCodePoint(number) : "";
    })
    .replace(/\s+/g, " ")
    .trim();
}

function durationFromTitle(title) {
  const match = title.match(/(\d+)\s*days?/i);
  if (!match) return undefined;
  const days = Number(match[1]);
  return days > 0 ? days : undefined;
}

function imageOf(item) {
  const media = item._embedded?.["wp:featuredmedia"]?.[0];
  if (!media || media.code) return "";
  return media.media_details?.sizes?.large?.source_url || media.source_url || "";
}

function destinationOf(item) {
  const groups = item._embedded?.["wp:term"] || [];
  for (const group of groups) {
    const term = (group || []).find((entry) => entry?.taxonomy === "destination" && entry?.name);
    if (term) return decode(term.name);
  }
  return "";
}

function mapItem(item, partner) {
  const title = decode(item.title?.rendered);
  if (!item.slug || !title) return null;
  const image = imageOf(item);
  const price = typeof item.price === "number" ? item.price : undefined;
  const durationDays = durationFromTitle(title);
  return {
    _id: `${partner.slug}-${item.id}`,
    slug: item.slug,
    title,
    description: decode(item.content?.rendered || item.excerpt?.rendered).slice(0, 1600),
    destinationCity: destinationOf(item),
    images: image ? [image] : [],
    operator: partner.name,
    externalId: `${partner.slug}:${item.id}`,
    sourceUrl: item.link || "",
    ...(durationDays ? { durationDays } : {}),
    ...(price !== undefined ? { price } : {}),
  };
}

async function loadType(partner, type, limit) {
  const url = `${partner.siteUrl}/wp-json/wp/v2/${type}?per_page=${limit}&_embed=wp:featuredmedia,wp:term`;
  try {
    const response = await fetch(url, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return [];
    const data = await response.json();
    if (!Array.isArray(data)) return [];
    return data.map((item) => mapItem(item, partner)).filter(Boolean);
  } catch (error) {
    return [];
  }
}

function uniqueSlugs(trips) {
  const seen = new Set();
  return trips.map((trip) => {
    if (!seen.has(trip.slug)) {
      seen.add(trip.slug);
      return trip;
    }
    const partnerKey = String(trip.externalId || "").split(":")[0] || "partner";
    let slug = `${trip.slug}-${partnerKey}`;
    let counter = 2;
    while (seen.has(slug)) {
      slug = `${trip.slug}-${partnerKey}-${counter}`;
      counter += 1;
    }
    seen.add(slug);
    return { ...trip, slug };
  });
}

export async function partnerTrips() {
  const now = Date.now();
  if (cache.trips && now - cache.at < TTL) return cache.trips;
  try {
    await mongooseConnect();
    await ensureDefaultPartner();
    const partners = await Partner.find({ enabled: true }).lean();
    const batches = await Promise.all(
      partners.flatMap((partner) => SOURCES.map((source) => loadType(partner, source.type, source.limit)))
    );
    const trips = uniqueSlugs(batches.flat());
    cache = { at: now, trips };
    return trips;
  } catch (error) {
    return cache.trips || [];
  }
}

export async function findPartnerTrip(slug) {
  const trips = await partnerTrips();
  return trips.find((trip) => trip.slug === slug) || null;
}
