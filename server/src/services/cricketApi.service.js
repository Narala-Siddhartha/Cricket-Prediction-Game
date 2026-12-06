import axios from 'axios';
import { paginateApiResults } from '../utils/paginateApiResults.js';

const MATCHES_PAGE_LIMIT = 5;
const MATCHES_PAGE_SIZE = 25;

function getMockMatches() {
  const now = Date.now();
  return [
    {
      id: 'mock-ind-aus-1',
      name: 'India vs Australia, 1st T20I',
      matchType: 't20',
      status: 'Match not started',
      venue: 'Wankhede Stadium, Mumbai',
      dateTimeGMT: new Date(now + 24 * 60 * 60 * 1000).toISOString(),
      teams: ['India', 'Australia'],
      teamInfo: [{ name: 'India', shortname: 'IND' }, { name: 'Australia', shortname: 'AUS' }]
    },
    {
      id: 'mock-ind-eng-1',
      name: 'India vs England, 2nd ODI',
      matchType: 'odi',
      status: 'Match not started',
      venue: "Lord's, London",
      dateTimeGMT: new Date(now + 48 * 60 * 60 * 1000).toISOString(),
      teams: ['India', 'England'],
      teamInfo: [{ name: 'India', shortname: 'IND' }, { name: 'England', shortname: 'ENG' }]
    },
    {
      id: 'mock-ind-pak-1',
      name: 'India vs Pakistan, Super 4, T20',
      matchType: 't20',
      status: 'Match not started',
      venue: 'Melbourne Cricket Ground, Melbourne',
      dateTimeGMT: new Date(now + 72 * 60 * 60 * 1000).toISOString(),
      teams: ['India', 'Pakistan'],
      teamInfo: [{ name: 'India', shortname: 'IND' }, { name: 'Pakistan', shortname: 'PAK' }]
    },
    {
      id: 'mock-eng-sa-1',
      name: 'England vs South Africa, ODI Series',
      matchType: 'odi',
      status: 'Match not started',
      venue: 'The Oval, London',
      dateTimeGMT: new Date(now + 36 * 60 * 60 * 1000).toISOString(),
      teams: ['England', 'South Africa'],
      teamInfo: [{ name: 'England', shortname: 'ENG' }, { name: 'South Africa', shortname: 'SA' }]
    },
    {
      id: 'mock-ipl-csk-mi-1',
      name: 'Chennai Super Kings vs Mumbai Indians, IPL',
      matchType: 't20',
      status: 'Match not started',
      venue: 'M. A. Chidambaram Stadium, Chennai',
      dateTimeGMT: new Date(now + 30 * 60 * 60 * 1000).toISOString(),
      teams: ['Chennai Super Kings', 'Mumbai Indians'],
      teamInfo: [{ name: 'Chennai Super Kings', shortname: 'CSK' }, { name: 'Mumbai Indians', shortname: 'MI' }]
    },
    {
      id: 'mock-ipl-rcb-kkr-1',
      name: 'Royal Challengers Bengaluru vs Kolkata Knight Riders, IPL',
      matchType: 't20',
      status: 'Match not started',
      venue: 'M. Chinnaswamy Stadium, Bengaluru',
      dateTimeGMT: new Date(now + 54 * 60 * 60 * 1000).toISOString(),
      teams: ['Royal Challengers Bengaluru', 'Kolkata Knight Riders'],
      teamInfo: [{ name: 'Royal Challengers Bengaluru', shortname: 'RCB' }, { name: 'Kolkata Knight Riders', shortname: 'KKR' }]
    },
    {
      id: 'mock-ipl-gt-rr-1',
      name: 'Gujarat Titans vs Rajasthan Royals, IPL',
      matchType: 't20',
      status: 'Match not started',
      venue: 'Narendra Modi Stadium, Ahmedabad',
      dateTimeGMT: new Date(now + 66 * 60 * 60 * 1000).toISOString(),
      teams: ['Gujarat Titans', 'Rajasthan Royals'],
      teamInfo: [{ name: 'Gujarat Titans', shortname: 'GT' }, { name: 'Rajasthan Royals', shortname: 'RR' }]
    },
    {
      id: 'mock-aus-sa-1',
      name: 'Australia vs South Africa, 1st Test',
      matchType: 'test',
      status: 'Match not started',
      venue: 'Sydney Cricket Ground, Sydney',
      dateTimeGMT: new Date(now + 96 * 60 * 60 * 1000).toISOString(),
      teams: ['Australia', 'South Africa'],
      teamInfo: [{ name: 'Australia', shortname: 'AUS' }, { name: 'South Africa', shortname: 'SA' }]
    },
    {
      id: 'mock-nz-wi-1',
      name: 'New Zealand vs West Indies, 1st T20I',
      matchType: 't20',
      status: 'Match not started',
      venue: 'Eden Park, Auckland',
      dateTimeGMT: new Date(now + 40 * 60 * 60 * 1000).toISOString(),
      teams: ['New Zealand', 'West Indies'],
      teamInfo: [{ name: 'New Zealand', shortname: 'NZ' }, { name: 'West Indies', shortname: 'WI' }]
    },
    {
      id: 'mock-ind-nz-t20-1',
      name: 'India vs New Zealand, 1st T20I',
      matchType: 't20',
      status: 'India won by 4 wkts',
      venue: 'Eden Park, Auckland',
      dateTimeGMT: new Date(now - 48 * 60 * 60 * 1000).toISOString(),
      teams: ['India', 'New Zealand'],
      teamInfo: [{ name: 'India', shortname: 'IND' }, { name: 'New Zealand', shortname: 'NZ' }]
    },
    {
      id: 'mock-ind-nz-t20-2',
      name: 'New Zealand vs India, 2nd T20I',
      matchType: 't20',
      status: 'India won by 4 wkts',
      venue: 'Seddon Park, Hamilton',
      dateTimeGMT: new Date(now - 24 * 60 * 60 * 1000).toISOString(),
      teams: ['New Zealand', 'India'],
      teamInfo: [{ name: 'New Zealand', shortname: 'NZ' }, { name: 'India', shortname: 'IND' }]
    },
    {
      id: 'mock-ind-nz-t20-3',
      name: 'New Zealand vs India, 3rd T20I',
      matchType: 't20',
      status: 'Match not started',
      venue: 'Sky Stadium, Wellington',
      dateTimeGMT: new Date(now + 18 * 60 * 60 * 1000).toISOString(),
      teams: ['New Zealand', 'India'],
      teamInfo: [{ name: 'New Zealand', shortname: 'NZ' }, { name: 'India', shortname: 'IND' }]
    },
    {
      id: 'mock-ind-nz-t20-4',
      name: 'New Zealand vs India, 4th T20I',
      matchType: 't20',
      status: 'Match not started',
      venue: 'Hagley Oval, Christchurch',
      dateTimeGMT: new Date(now + 66 * 60 * 60 * 1000).toISOString(),
      teams: ['New Zealand', 'India'],
      teamInfo: [{ name: 'New Zealand', shortname: 'NZ' }, { name: 'India', shortname: 'IND' }]
    },
    {
      id: 'mock-ind-nz-t20-5',
      name: 'New Zealand vs India, 5th T20I',
      matchType: 't20',
      status: 'Match not started',
      venue: 'Bay Oval, Mount Maunganui',
      dateTimeGMT: new Date(now + 114 * 60 * 60 * 1000).toISOString(),
      teams: ['New Zealand', 'India'],
      teamInfo: [{ name: 'New Zealand', shortname: 'NZ' }, { name: 'India', shortname: 'IND' }]
    }
  ];
}

// In-memory cache for API calls to preserve daily quota and speed up search
const memoryCache = new Map();

function getFromCache(key) {
  const entry = memoryCache.get(key);
  if (!entry) return null;
  if (entry.expiresAt && Date.now() > entry.expiresAt) {
    memoryCache.delete(key);
    return null;
  }
  return entry.value;
}

function setToCache(key, value, ttlMs) {
  memoryCache.set(key, {
    value,
    expiresAt: ttlMs ? Date.now() + ttlMs : null
  });
}

function apiClient() {
  return axios.create({
    baseURL: process.env.CRICKET_API_BASE_URL || 'https://api.cricapi.com/v1',
    timeout: 10000
  });
}

function hasApiKey() {
  const key = process.env.CRICKET_API_KEY;
  return Boolean(key && key.trim().length > 5 && key !== 'your_api_key_here');
}

async function safeApiCall(endpoint, params = {}, ttlMs = 5 * 60 * 1000) {
  if (!hasApiKey()) return null;

  const cacheKey = `${endpoint}:${JSON.stringify(params)}`;
  const cached = getFromCache(cacheKey);
  if (cached) return cached;

  try {
    const response = await apiClient().get(endpoint, {
      params: { apikey: process.env.CRICKET_API_KEY, ...params }
    });

    if (response.data?.status === 'failure') {
      console.warn(`[CricAPI Warning] Endpoint ${endpoint} returned failure:`, response.data.reason || response.data);
      return null;
    }

    const data = response.data;
    if (data) {
      setToCache(cacheKey, data, ttlMs);
    }
    return data;
  } catch (error) {
    console.warn(`[CricAPI Network Warning] Endpoint ${endpoint} failed:`, error.message);
    return null;
  }
}

// Map team/franchise aliases to league/tournament search terms
const LEAGUE_TEAM_MAP = {
  india: ['India', 'IND', 'India tour of New Zealand'],
  ind: ['India', 'IND', 'India tour of New Zealand'],
  'new zealand': ['New Zealand', 'NZ', 'Black Caps', 'India tour of New Zealand', 'India'],
  newzealand: ['New Zealand', 'NZ', 'India tour of New Zealand', 'India'],
  nz: ['New Zealand', 'NZ', 'India tour of New Zealand', 'India'],
  australia: ['Australia', 'AUS'],
  aus: ['Australia', 'AUS'],
  england: ['England', 'ENG'],
  eng: ['England', 'ENG'],
  pakistan: ['Pakistan', 'PAK'],
  pak: ['Pakistan', 'PAK'],
  'south africa': ['South Africa', 'SA'],
  sa: ['South Africa', 'SA'],
  t20: ['T20', 'T20I', 'India tour of New Zealand', 'IPL'],
  t20i: ['T20', 'T20I', 'India tour of New Zealand'],
  ipl: ['IPL', 'Indian Premier League'],
  csk: ['IPL', 'Indian Premier League'],
  'chennai super kings': ['IPL', 'Indian Premier League'],
  chennai: ['IPL', 'Indian Premier League'],
  mi: ['IPL', 'Indian Premier League', 'Mumbai'],
  'mumbai indians': ['IPL', 'Indian Premier League', 'Mumbai'],
  mumbai: ['IPL', 'Indian Premier League', 'Mumbai'],
  rcb: ['IPL', 'Indian Premier League'],
  'royal challengers': ['IPL', 'Indian Premier League'],
  'royal challengers bangalore': ['IPL', 'Indian Premier League'],
  'royal challengers bengaluru': ['IPL', 'Indian Premier League'],
  bangalore: ['IPL', 'Indian Premier League'],
  bengaluru: ['IPL', 'Indian Premier League'],
  kkr: ['IPL', 'Indian Premier League'],
  'kolkata knight riders': ['IPL', 'Indian Premier League'],
  kolkata: ['IPL', 'Indian Premier League'],
  dc: ['IPL', 'Indian Premier League'],
  'delhi capitals': ['IPL', 'Indian Premier League'],
  delhi: ['IPL', 'Indian Premier League'],
  srh: ['IPL', 'Indian Premier League'],
  'sunrisers hyderabad': ['IPL', 'Indian Premier League'],
  hyderabad: ['IPL', 'Indian Premier League'],
  rr: ['IPL', 'Indian Premier League'],
  'rajasthan royals': ['IPL', 'Indian Premier League'],
  rajasthan: ['IPL', 'Indian Premier League'],
  gt: ['IPL', 'Indian Premier League'],
  'gujarat titans': ['IPL', 'Indian Premier League'],
  gujarat: ['IPL', 'Indian Premier League'],
  lsg: ['IPL', 'Indian Premier League'],
  'lucknow super giants': ['IPL', 'Indian Premier League'],
  lucknow: ['IPL', 'Indian Premier League'],
  pbks: ['IPL', 'Indian Premier League'],
  'punjab kings': ['IPL', 'Indian Premier League'],
  punjab: ['IPL', 'Indian Premier League'],
  bbl: ['Big Bash League'],
  psl: ['Pakistan Super League'],
  cpl: ['Caribbean Premier League'],
  sa20: ['SA20'],
  mlc: ['Major League Cricket'],
  hundred: ['The Hundred']
};

const TEAM_QUERY_ALIASES = {
  india: ['india'],
  ind: ['india'],
  australia: ['australia'],
  aus: ['australia'],
  england: ['england'],
  eng: ['england'],
  pakistan: ['pakistan'],
  pak: ['pakistan'],
  'south africa': ['south africa'],
  sa: ['south africa'],
  'new zealand': ['new zealand'],
  newzealand: ['new zealand'],
  nz: ['new zealand'],
  'west indies': ['west indies'],
  wi: ['west indies'],
  'sri lanka': ['sri lanka'],
  sl: ['sri lanka'],
  bangladesh: ['bangladesh'],
  ban: ['bangladesh'],
  afghanistan: ['afghanistan'],
  afg: ['afghanistan'],
  csk: ['chennai super kings'],
  chennai: ['chennai super kings'],
  'chennai super kings': ['chennai super kings'],
  mi: ['mumbai indians'],
  mumbai: ['mumbai indians'],
  'mumbai indians': ['mumbai indians'],
  rcb: ['royal challengers bengaluru', 'royal challengers bangalore'],
  bengaluru: ['royal challengers bengaluru', 'royal challengers bangalore'],
  bangalore: ['royal challengers bengaluru', 'royal challengers bangalore'],
  'royal challengers bengaluru': ['royal challengers bengaluru', 'royal challengers bangalore'],
  'royal challengers bangalore': ['royal challengers bengaluru', 'royal challengers bangalore'],
  kkr: ['kolkata knight riders'],
  kolkata: ['kolkata knight riders'],
  'kolkata knight riders': ['kolkata knight riders'],
  dc: ['delhi capitals'],
  delhi: ['delhi capitals'],
  'delhi capitals': ['delhi capitals'],
  rr: ['rajasthan royals'],
  rajasthan: ['rajasthan royals'],
  'rajasthan royals': ['rajasthan royals'],
  srh: ['sunrisers hyderabad'],
  sunrisers: ['sunrisers hyderabad'],
  hyderabad: ['sunrisers hyderabad'],
  'sunrisers hyderabad': ['sunrisers hyderabad'],
  gt: ['gujarat titans'],
  gujarat: ['gujarat titans'],
  'gujarat titans': ['gujarat titans'],
  lsg: ['lucknow super giants'],
  lucknow: ['lucknow super giants'],
  'lucknow super giants': ['lucknow super giants'],
  pbks: ['punjab kings', 'kings xi punjab'],
  punjab: ['punjab kings', 'kings xi punjab'],
  'punjab kings': ['punjab kings', 'kings xi punjab'],
  'kings xi punjab': ['punjab kings', 'kings xi punjab']
};

export function normalizeMatch(raw) {
  const teamNames = raw.teams?.length ? raw.teams : raw.teamInfo?.map((team) => team.name).filter(Boolean) || [];
  const teams = teamNames.slice(0, 2).map((name) => {
    const info = raw.teamInfo?.find((team) => team.name === name);
    return { name, shortName: info?.shortname || info?.shortName || name.slice(0, 3).toUpperCase() };
  });

  const parsedDate = raw.dateTimeGMT ? new Date(raw.dateTimeGMT) : (raw.date ? new Date(raw.date) : new Date());

  return {
    apiMatchId: raw.id,
    name: raw.name || `${teams[0]?.name || 'Team A'} vs ${teams[1]?.name || 'Team B'}`,
    matchType: raw.matchType || 'cricket',
    venue: raw.venue || 'Venue TBA',
    dateTimeGMT: Number.isNaN(parsedDate.getTime()) ? new Date() : parsedDate,
    teams,
    apiStatus: raw.status || 'Scheduled',
    raw
  };
}

function isValidMatch(match) {
  if (!match.apiMatchId) return false;
  if (!match.teams || match.teams.length < 2) return false;
  const t1 = (match.teams[0].name || '').trim().toLowerCase();
  const t2 = (match.teams[1].name || '').trim().toLowerCase();
  if (t1 === 'tbc' && t2 === 'tbc') return false;
  if (!t1 || !t2) return false;
  return true;
}

function isCompleted(match) {
  const status = match.apiStatus || '';
  const raw = match.raw || {};
  return Boolean(
    raw.matchEnded ||
    /won|draw|tie|no result|abandoned|cancel/i.test(status) ||
    (raw.matchWinner && raw.matchWinner !== 'No Winner')
  );
}

export function matchMatchesQuery(match, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;

  const teamNames = (match.teams || []).map((t) => (typeof t === 'string' ? t : t.name || '')).filter(Boolean);
  const teamShortNames = (match.teams || []).map((t) => (typeof t === 'string' ? '' : t.shortName || '')).filter(Boolean);

  const teamAliases = TEAM_QUERY_ALIASES[q];
  if (teamAliases) {
    return teamShortNames.some((shortName) => shortName.toLowerCase() === q) ||
      teamNames.some((name) => teamAliases.some((alias) =>
        new RegExp(`\\b${escapeRegExp(alias)}\\b`, 'i').test(name)
      ));
  }

  if (['t20', 't20i', 'odi', 'test'].includes(q)) {
    const matchType = (match.matchType || '').toLowerCase();
    return matchType === q || (q === 't20' && matchType === 't20i');
  }

  if (q.length <= 3) {
    const regex = new RegExp(`\\b${escapeRegExp(q)}\\b`, 'i');
    if (teamShortNames.some((shortName) => shortName.toLowerCase() === q)) return true;
    if (teamNames.some((name) => regex.test(name))) return true;
  }

  // General text search
  const searchable = [
    match.name,
    match.matchType,
    match.venue,
    match.apiStatus,
    ...teamNames,
    ...teamShortNames
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (searchable.includes(q)) {
    return true;
  }

  // Check alias terms
  const aliases = LEAGUE_TEAM_MAP[q] || [];
  return aliases.some((alias) => searchable.includes(alias.toLowerCase()));
}

export function getMockFallbackMatches(query, allowMockFallback) {
  if (!allowMockFallback) return [];
  const mockMatches = getMockMatches().map(normalizeMatch);
  return query ? mockMatches.filter((match) => matchMatchesQuery(match, query)) : mockMatches;
}

function parseSeriesDate(dateStr, fallbackYear) {
  if (!dateStr) return null;
  const str = dateStr.trim();
  if (/\b20\d{2}\b/.test(str)) {
    const d = new Date(str);
    return Number.isNaN(d.getTime()) ? null : d;
  }
  const year = fallbackYear || new Date().getFullYear();
  const d = new Date(`${str} ${year}`);
  return Number.isNaN(d.getTime()) ? null : d;
}

function getSeriesDates(s) {
  const yearMatch = (s.name && s.name.match(/\b(20\d{2})\b/)) || (s.startDate && s.startDate.match(/\b(20\d{2})\b/));
  const year = yearMatch ? yearMatch[1] : new Date().getFullYear();
  const start = parseSeriesDate(s.startDate, year) || new Date('1970');
  const end = parseSeriesDate(s.endDate, year) || new Date(start.getTime() + 35 * 86400000);
  return { start, end };
}

function rankAndFilterSeries(seriesList, query = '') {
  const now = Date.now();
  const q = (query || '').toLowerCase().trim();

  // Deduplicate and filter out series with no matches
  const seriesMap = new Map();
  for (const s of seriesList) {
    if (s && s.matches > 0 && !seriesMap.has(s.id)) {
      seriesMap.set(s.id, s);
    }
  }

  return [...seriesMap.values()].sort((a, b) => {
    // 1. Direct name match bonus
    const aNameMatch = q && a.name.toLowerCase().includes(q) ? 1 : 0;
    const bNameMatch = q && b.name.toLowerCase().includes(q) ? 1 : 0;
    if (aNameMatch !== bNameMatch) return bNameMatch - aNameMatch;

    const { start: startA, end: endA } = getSeriesDates(a);
    const { start: startB, end: endB } = getSeriesDates(b);

    // Is active/ongoing?
    const isOngoingA = startA.getTime() <= now && endA.getTime() >= (now - 3 * 86400000);
    const isOngoingB = startB.getTime() <= now && endB.getTime() >= (now - 3 * 86400000);
    if (isOngoingA && !isOngoingB) return -1;
    if (!isOngoingA && isOngoingB) return 1;

    // Both ongoing: most recently started first
    if (isOngoingA && isOngoingB) {
      return startB.getTime() - startA.getTime();
    }

    // Both upcoming (future): soonest start first!
    const isUpcomingA = startA.getTime() > now;
    const isUpcomingB = startB.getTime() > now;
    if (isUpcomingA && !isUpcomingB) return -1;
    if (!isUpcomingA && isUpcomingB) return 1;
    if (isUpcomingA && isUpcomingB) {
      return startA.getTime() - startB.getTime();
    }

    // Both past: most recently ended first
    return endB.getTime() - endA.getTime();
  });
}

async function fetchActiveFeaturedSeriesMatches() {
  const cacheKey = 'active_featured_series_matches_v2';
  const cached = getFromCache(cacheKey);
  if (cached) return cached;

  if (!hasApiKey()) return [];

  const candidateKeywords = ['India', 'New Zealand', 'Australia', 'England', 'IPL'];
  const seriesList = [];

  for (const kw of candidateKeywords) {
    const res = await safeApiCall('/series', { offset: 0, search: kw }, 15 * 60 * 1000);
    if (res?.data?.length) {
      seriesList.push(...res.data);
    }
  }

  const ranked = rankAndFilterSeries(seriesList).slice(0, 5);
  const matches = [];

  for (const s of ranked) {
    const sInfo = await safeApiCall('/series_info', { id: s.id }, 15 * 60 * 1000);
    const mList = sInfo?.data?.matchList || [];
    for (const m of mList) {
      const normalized = normalizeMatch(m);
      if (isValidMatch(normalized)) {
        matches.push(normalized);
      }
    }
  }

  if (matches.length) {
    setToCache(cacheKey, matches, 10 * 60 * 1000);
  }
  return matches;
}

export async function fetchCurrentMatches() {
  const rawList = await paginateApiResults(
    (offset) => safeApiCall('/currentMatches', { offset }, 3 * 60 * 1000),
    { maxPages: 2, pageSize: MATCHES_PAGE_SIZE }
  );
  return rawList.map(normalizeMatch).filter(isValidMatch);
}

async function fetchAllMatchPages() {
  const rawList = await paginateApiResults(
    (offset) => safeApiCall('/matches', { offset }, 5 * 60 * 1000),
    { maxPages: MATCHES_PAGE_LIMIT, pageSize: MATCHES_PAGE_SIZE }
  );
  return rawList.map(normalizeMatch).filter(isValidMatch);
}

async function fetchMatchesForQuery(query) {
  const searchTerms = [query];
  if (LEAGUE_TEAM_MAP[query]) {
    for (const term of LEAGUE_TEAM_MAP[query]) {
      const lower = term.toLowerCase();
      if (!searchTerms.includes(lower)) {
        searchTerms.push(lower);
      }
    }
  }

  // The all-matches feed includes fixtures not present in the current-matches feed.
  const [currentMatches, allMatchPages] = await Promise.all([
    fetchCurrentMatches(),
    fetchAllMatchPages()
  ]);

  // 2. Search series matching query and aliases
  const seriesCandidates = [];
  for (const term of searchTerms) {
    const sRes = await safeApiCall('/series', { offset: 0, search: term }, 30 * 60 * 1000);
    const list = sRes?.data || [];
    seriesCandidates.push(...list);
  }

  // Rank and prioritize series (ongoing first, soonest upcoming next!)
  const sortedSeries = rankAndFilterSeries(seriesCandidates, query).slice(0, 6);

  // 3. Fetch series_info for each candidate series
  const seriesMatches = [];
  for (const s of sortedSeries) {
    const infoRes = await safeApiCall('/series_info', { id: s.id }, 30 * 60 * 1000);
    const list = infoRes?.data?.matchList || [];
    seriesMatches.push(...list.map(normalizeMatch));
  }

  // 4. Merge and deduplicate by apiMatchId
  const allMatches = [...currentMatches, ...allMatchPages, ...seriesMatches];
  const uniqueMatches = new Map();
  for (const match of allMatches) {
    if (match.apiMatchId && !uniqueMatches.has(match.apiMatchId) && isValidMatch(match)) {
      uniqueMatches.set(match.apiMatchId, match);
    }
  }

  // 5. Filter for matches that match query or aliases
  const matched = [...uniqueMatches.values()].filter((match) => matchMatchesQuery(match, query));
  return matched;
}

export async function searchCurrentAndUpcomingMatches(searchText) {
  const query = (searchText || '').trim().toLowerCase();

  // If query is empty, return current matches PLUS prominent active series matches (like India vs New Zealand!)
  if (!query) {
    const cacheKey = 'default_active_matches_v2';
    const cachedResults = getFromCache(cacheKey);
    if (cachedResults) {
      return cachedResults;
    }

    const [currentMatches, allMatchPages, featuredSeriesMatches] = await Promise.all([
      fetchCurrentMatches(),
      fetchAllMatchPages(),
      fetchActiveFeaturedSeriesMatches()
    ]);

    const uniqueMap = new Map();
    for (const m of featuredSeriesMatches) {
      if (m.apiMatchId && !uniqueMap.has(m.apiMatchId) && isValidMatch(m)) {
        uniqueMap.set(m.apiMatchId, m);
      }
    }
    for (const m of [...currentMatches, ...allMatchPages]) {
      if (m.apiMatchId && !uniqueMap.has(m.apiMatchId) && isValidMatch(m)) {
        uniqueMap.set(m.apiMatchId, m);
      }
    }

    let allMatches = [...uniqueMap.values()];
    if (!allMatches.length) {
      allMatches = getMockFallbackMatches('', !hasApiKey());
    }

    // Sort: live & upcoming matches first (soonest first), then completed matches
    allMatches.sort((a, b) => {
      const aCompleted = isCompleted(a);
      const bCompleted = isCompleted(b);
      if (!aCompleted && bCompleted) return -1;
      if (aCompleted && !bCompleted) return 1;

      const timeA = new Date(a.dateTimeGMT).getTime() || 0;
      const timeB = new Date(b.dateTimeGMT).getTime() || 0;
      return timeA - timeB;
    });

    setToCache(cacheKey, allMatches, 3 * 60 * 1000);
    return allMatches;
  }

  const cacheKey = `search:${query}`;
  const cachedResults = getFromCache(cacheKey);
  if (cachedResults) {
    return cachedResults;
  }

  let matches = [];

  if (hasApiKey()) {
    try {
      matches = await fetchMatchesForQuery(query);
    } catch (err) {
      console.warn('[CricAPI search error]', err.message);
    }
  }

  // If external API has no results, quota is exhausted, or error occurred:
  // Use mock fixtures only when no provider key is configured.
  if (!matches.length) {
    matches = getMockFallbackMatches(query, !hasApiKey());
  }

  // Sort matches: upcoming & live matches first (soonest first), then completed matches
  matches.sort((a, b) => {
    const aCompleted = isCompleted(a);
    const bCompleted = isCompleted(b);
    if (!aCompleted && bCompleted) return -1;
    if (aCompleted && !bCompleted) return 1;

    const timeA = new Date(a.dateTimeGMT).getTime() || 0;
    const timeB = new Date(b.dateTimeGMT).getTime() || 0;
    return timeA - timeB;
  });

  // Cache results for 5 minutes
  if (matches.length) {
    setToCache(cacheKey, matches, 5 * 60 * 1000);
  }

  return matches;
}

export async function fetchMatchInfo(apiMatchId) {
  if (!apiMatchId) return null;

  if (apiMatchId.startsWith('mock-')) {
    const mock = getMockMatches().find((match) => match.id === apiMatchId);
    return mock ? normalizeMatch(mock) : null;
  }

  const cacheKey = `match_info:${apiMatchId}`;
  const cached = getFromCache(cacheKey);
  if (cached) return cached;

  const response = await safeApiCall('/match_info', { id: apiMatchId }, 2 * 60 * 1000);
  const raw = response?.data;
  if (raw) {
    const normalized = normalizeMatch(raw);
    if (isCompleted(normalized)) {
      setToCache(cacheKey, normalized, 24 * 60 * 60 * 1000); // 24 hours for completed matches
    } else {
      setToCache(cacheKey, normalized, 2 * 60 * 1000);
    }
    return normalized;
  }

  const mock = getMockMatches().find((m) => m.id === apiMatchId);
  return mock ? normalizeMatch(mock) : null;
}

export function extractWinner(matchInfo) {
  const status = matchInfo?.apiStatus || '';
  const teamNames = matchInfo?.teams?.map((team) => team.name) || [];
  const raw = matchInfo?.raw || {};

  // Check CricAPI direct matchWinner field first
  const rawWinner = raw.matchWinner;
  let winner = null;
  if (rawWinner && rawWinner !== 'No Winner') {
    winner = teamNames.find(
      (name) => name.toLowerCase() === rawWinner.toLowerCase() ||
        rawWinner.toLowerCase().includes(name.toLowerCase()) ||
        name.toLowerCase().includes(rawWinner.toLowerCase())
    );
  }

  // Fallback: check regex on status string
  if (!winner) {
    winner = teamNames.find((teamName) => new RegExp(`\\b${escapeRegExp(teamName)}\\b`, 'i').test(status)) || null;
  }

  const completed = Boolean(
    raw.matchEnded ||
    /won|draw|tie|no result|abandoned|cancel/i.test(status) ||
    (rawWinner && rawWinner !== 'No Winner')
  );

  return {
    completed,
    winnerTeam: /won/i.test(status) || (rawWinner && rawWinner !== 'No Winner') ? winner : null,
    resultText: status || (winner ? `${winner} won` : completed ? 'Match concluded' : '')
  };
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
