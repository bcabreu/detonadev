export const categorySlugs = [
  'home-lab',
  'linux',
  'redes',
  'soc',
  'logs',
  'ferramentas',
  'isc2-cc',
  'seguranca-da-informacao',
  'siem',
  'wazuh',
  'blue-team',
  'mitre-attck',
  'hardening',
] as const;

export type CategorySlug = typeof categorySlugs[number];

export function isValidCategory(slug: string): slug is CategorySlug {
  return categorySlugs.includes(slug as CategorySlug);
}
