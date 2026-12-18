/**
 * Logos for the homepage strip under the hero (src/components/LogoStrip.astro).
 * Files live in src/assets/clients/ (supplied by CnT AI; only empty margins trimmed).
 *
 * Only list businesses that have agreed to appear. Never add a logo of an
 * anonymised case-study client (the two Skopje real estate agencies or the
 * Skopje car dealership), see src/content/case-studies.ts.
 * Set `show: false` to hide a logo without deleting it.
 */
export interface ClientLogo {
  file: string;
  /** Used as the image's alt text. null → a neutral "client logo" label. */
  name: string | null;
  show: boolean;
}

export const clientLogos: ClientLogo[] = [
  { file: 'client-01.png', name: 'Дарма дома', show: true },
  { file: 'client-02.png', name: null, show: true },
  { file: 'client-03.png', name: 'Македонска куќа', show: true },
  { file: 'client-04.png', name: 'Mono Alex', show: true },
  { file: 'client-05.png', name: 'Varmo', show: true },
  { file: 'client-06.png', name: null, show: true },
  { file: 'client-07.png', name: 'Roberto Navali', show: true },
  { file: 'client-08.png', name: 'Avanti', show: true },
  { file: 'client-09.png', name: 'Order Delivery', show: true },
  { file: 'client-10.png', name: 'Агенција за млади и спорт', show: true },
  { file: 'client-11.png', name: 'КМГ ЕОЛ Квазар', show: true },
  { file: 'client-12.png', name: 'Flex Group', show: true },
  { file: 'client-13.png', name: 'Minako', show: true },
  { file: 'client-14.png', name: 'Шарлота', show: true },
];
