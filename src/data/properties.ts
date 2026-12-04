export type Country = 'Cambodia' | 'Indonesia' | 'Laos' | 'Philippines' | 'Thailand' | 'Vietnam'

export type CountryFilter = 'All' | Country

export interface Property {
  id: string
  name: string
  country: Country
  /** New Year's event page for this hostel. Empty string shows COMING SOON. */
  url: string
}

export const COUNTRIES: CountryFilter[] = ['All', 'Cambodia', 'Indonesia', 'Laos', 'Philippines', 'Thailand', 'Vietnam']

/**
 * Event pages, live since 4 Dec 2026. Each one was opened and its page title
 * checked against the hostel. Bangkok and Phuket do not follow the usual slug.
 * Kampot has no page, so it shows COMING SOON. Add it here when it goes up.
 */
const EVENT_PAGES: Partial<Record<string, string>> = {
  'koh-rong': 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-koh-rong',
  'koh-sdach': 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-koh-sdach',
  'phnom-penh': 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-phnom-penh',
  'siem-reap': 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-siem-reap',
  'gili-t': 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-gili-trawangan',
  'kuta-lombok': 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-kuta-lombok',
  'nusa-lembongan': 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-nusa-lembongan',
  uluwatu: 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-uluwatu',
  'luang-prabang': 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-luang-prabang',
  'vang-vieng': 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-vang-vieng',
  dumaguete: 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-dumaguete',
  manila: 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-manila',
  'nacpan-beach': 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-nacpan',
  panglao: 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-panglao',
  siargao: 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-siargao',
  siquijor: 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-siquijor',
  bangkok: 'https://madmonkeyhostels.com/tours-events/new-year-s-eve-party-2026',
  'chiang-mai': 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-chiang-mai',
  pai: 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-pai',
  phuket: 'https://madmonkeyhostels.com/tours-events/white-rooftop-and-pool-party-new-years-eve-2026-27',
  hanoi: 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-hanoi',
  'hoi-an': 'https://madmonkeyhostels.com/tours-events/new-year-s-party-mad-monkey-hoi-an',
}

const RAW: Array<[id: string, name: string, country: Country]> = [
  ['koh-rong', 'Koh Rong', 'Cambodia'],
  ['koh-sdach', 'Koh Sdach', 'Cambodia'],
  ['phnom-penh', 'Phnom Penh', 'Cambodia'],
  ['siem-reap', 'Siem Reap', 'Cambodia'],
  ['kampot', 'Kampot', 'Cambodia'],
  ['gili-t', 'Gili T', 'Indonesia'],
  ['kuta-lombok', 'Kuta Lombok', 'Indonesia'],
  ['nusa-lembongan', 'Nusa Lembongan', 'Indonesia'],
  ['uluwatu', 'Uluwatu', 'Indonesia'],
  ['luang-prabang', 'Luang Prabang', 'Laos'],
  ['vang-vieng', 'Vang Vieng', 'Laos'],
  ['dumaguete', 'Dumaguete', 'Philippines'],
  ['manila', 'Manila', 'Philippines'],
  ['nacpan-beach', 'Nacpan Beach', 'Philippines'],
  ['panglao', 'Panglao', 'Philippines'],
  ['siargao', 'Siargao', 'Philippines'],
  ['siquijor', 'Siquijor', 'Philippines'],
  ['bangkok', 'Bangkok', 'Thailand'],
  ['chiang-mai', 'Chiang Mai', 'Thailand'],
  ['pai', 'Pai', 'Thailand'],
  ['phuket', 'Phuket', 'Thailand'],
  ['hanoi', 'Hanoi', 'Vietnam'],
  ['hoi-an', 'Hoi An', 'Vietnam'],
]

export const PROPERTIES: Property[] = RAW.map(([id, name, country]) => ({
  id,
  name,
  country,
  url: EVENT_PAGES[id] ?? '',
}))
