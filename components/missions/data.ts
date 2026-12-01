import { geoDistance } from "d3-geo";
import type { Feature, FeatureCollection, MultiLineString, Polygon } from "geojson";
import raw from "@/data/missions.json";
import geoRaw from "@/data/geo.json";

export type Localized = Record<string, string>;
export type Region = "europe" | "africa" | "americas" | "asia" | "multi";
export type MissionType = "emb" | "hc" | "cg" | "pm";

export type Mission = {
  id: string;
  r: Region;
  type: MissionType;
  lat: number;
  lon: number;
  /** Absolute URL for external sites, or a path such as "/paris" for pages in this app. */
  url: string | null;
  live: number;
  city: Localized;
  country: Localized;
  /** i18n key for an extra note, or "" */
  note: string;
};

export type Leader = { name: string; role: string; img: string };

export { LANGS, LANG_CODES, LANG_STORAGE_KEY, LOCALES, RTL_LANGS, isLang, isRtl } from "@/components/shared/languages";

export const MISSIONS = raw.ms as Mission[];
export const HOME = {
  ll: [raw.home.ll[0], raw.home.ll[1]] as [number, number],
  name: raw.home.name as Localized,
};
export const LEADERS = raw.leaders as Leader[];
export const REGIONS: Region[] = ["europe", "africa", "americas", "asia", "multi"];

export const GEO = geoRaw as unknown as {
  land: FeatureCollection;
  borders: MultiLineString;
  sl: Feature<Polygon>;
};

const I18N = raw.i18n as Record<string, Record<string, string>>;

/** Translation lookup. Falls back to English only when a key is missing (an empty string is a valid value). */
export function translate(lang: string, key: string): string {
  const v = I18N[lang]?.[key];
  return v === undefined ? I18N.en[key] ?? key : v;
}

export const localName = (o: Localized, lang: string) => o[lang] || o.en;

export const isExternal = (url: string) => /^https?:\/\//.test(url);

/** Every city and country name in every language, for search. */
export const SEARCH_TEXT: Record<string, string> = Object.fromEntries(
  MISSIONS.map((m) => [
    m.id,
    Object.keys(m.city)
      .flatMap((k) => [m.city[k], m.country[k]])
      .join(" ")
      .toLowerCase(),
  ]),
);

/** Distance from Freetown, rounded to 10 km. */
export const DISTANCE_KM: Record<string, number> = Object.fromEntries(
  MISSIONS.map((m) => [m.id, Math.round((geoDistance(HOME.ll, [m.lon, m.lat]) * 6371) / 10) * 10]),
);

export const MISSION_BY_ID: Record<string, Mission> = Object.fromEntries(MISSIONS.map((m) => [m.id, m]));
