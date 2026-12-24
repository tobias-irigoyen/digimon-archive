const API_URL = "https://digi-api.com/api/v1/digimon";

// TYPES

/** What the list endpoint returns for each Digimon. */
export type DigimonSummary = {
  id: number;
  name: string;
  image: string;
};

export type Evolution = {
  id: number | null;
  digimon: string;
  condition: string;
};

export type DigimonDetail = {
  id: number;
  name: string;
  xAntibody: boolean;
  releaseDate: string | null;
  images: { href: string; transparent: boolean }[];
  levels: { id: number; level: string }[];
  types: { id: number; type: string }[];
  attributes: { id: number; attribute: string }[];
  fields: { id: number; field: string; image: string }[];
  descriptions: { origin: string; language: string; description: string }[];
  skills: {
    id: number;
    skill: string;
    translation: string;
    description: string;
  }[];
  priorEvolutions: Evolution[];
  nextEvolutions: Evolution[];
};

export type DigimonPage = {
  digimons: DigimonSummary[];
  totalPages: number;
};

export type DigimonQuery = {
  page: number;
  pageSize: number;
  name?: string;
  attribute?: string;
};

// REQUEST CACHE

class ApiError extends Error {
  constructor(public status: number) {
    super("Error obtaining Digimons");
  }
}

type CacheEntry = {
  promise: Promise<unknown>;
  controller: AbortController;
  waiting: number;
  data?: unknown;
};

const cache = new Map<string, CacheEntry>();

/**
 * GET with an in-memory cache. Each URL is requested once per visit, and
 * components asking for the same URL at the same time share one request.
 * The request is only cancelled when every component waiting for it has left,
 * so callers must check `signal.aborted` before using the result.
 */
const cachedGet = <T>(url: string, signal: AbortSignal): Promise<T> => {
  let entry = cache.get(url);

  if (!entry) {
    const controller = new AbortController();
    const newEntry: CacheEntry = {
      controller,
      waiting: 0,
      promise: fetch(url, { signal: controller.signal }).then((response) => {
        if (!response.ok) throw new ApiError(response.status);
        return response.json();
      }),
    };

    newEntry.promise.then(
      (data) => {
        newEntry.data = data;
      },
      () => {
        // Failed requests are not kept, so they can be tried again
        if (cache.get(url) === newEntry) cache.delete(url);
      }
    );

    cache.set(url, newEntry);
    entry = newEntry;
  }

  const current = entry;

  if (current.data === undefined) {
    current.waiting += 1;
    signal.addEventListener(
      "abort",
      () => {
        current.waiting -= 1;
        if (current.waiting === 0 && current.data === undefined) {
          if (cache.get(url) === current) cache.delete(url);
          current.controller.abort();
        }
      },
      { once: true }
    );
  }

  return current.promise as Promise<T>;
};

// ENDPOINTS

const detailUrl = (id: number) => `${API_URL}/${id}`;

export const getDigimon = (id: number, signal: AbortSignal) =>
  cachedGet<DigimonDetail>(detailUrl(id), signal);

/** Returns the detail only if it was already downloaded. */
export const getCachedDigimon = (id: number) =>
  cache.get(detailUrl(id))?.data as DigimonDetail | undefined;

export const getDigimonPage = async (
  { page, pageSize, name, attribute }: DigimonQuery,
  signal: AbortSignal
): Promise<DigimonPage> => {
  const params = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
  });
  if (name) params.set("name", name);
  if (attribute) params.set("attribute", attribute);

  try {
    const data = await cachedGet<{
      content?: DigimonSummary[];
      pageable?: { totalPages?: number };
    }>(`${API_URL}?${params}`, signal);

    return {
      digimons: data.content ?? [],
      totalPages: data.pageable?.totalPages ?? 0,
    };
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      return { digimons: [], totalPages: 0 };
    }
    throw error;
  }
};

/** Searches the whole archive by name, or by number when the text is a number. */
export const searchDigimons = async (
  query: DigimonQuery,
  signal: AbortSignal
): Promise<DigimonPage> => {
  if (query.name && /^\d+$/.test(query.name)) {
    try {
      const digimon = await getDigimon(Number(query.name), signal);
      const matchesAttribute =
        !query.attribute ||
        digimon.attributes?.some((a) => a.attribute === query.attribute);

      return matchesAttribute
        ? {
            digimons: [
              {
                id: digimon.id,
                name: digimon.name,
                image: digimon.images?.[0]?.href ?? "",
              },
            ],
            totalPages: 1,
          }
        : { digimons: [], totalPages: 0 };
    } catch (error) {
      // No Digimon has that number: look for it in the names instead
      if (!(error instanceof ApiError)) throw error;
    }
  }

  return getDigimonPage(query, signal);
};
