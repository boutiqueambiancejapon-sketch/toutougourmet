// @cdc tableau de bord — sites ouverts par la connexion unique (lib/server/dashboard-login/sso.ts). Données seules,
// sans crypto : le menu des sites (lib/seo-dash/config.ts) les lit aussi.

export interface SsoTarget {
  key: string
  label: string
  host: string
  env: string
}

export const SSO_TARGETS: SsoTarget[] = [
  { key: 'aj', label: 'Ambiance Japon', host: 'ambiance-japon.com', env: 'DASHBOARD_SSO_AJ' },
  { key: 'miami', label: 'Miami with Neko', host: 'miamiwithneko.com', env: 'DASHBOARD_SSO_MIAMI' },
  { key: 'belgium', label: 'Travel to Belgium', host: 'travel-to-belgium.com', env: 'DASHBOARD_SSO_BELGIUM' },
  { key: 'newyork', label: 'NYC with Neko', host: 'nycwithneko.com', env: 'DASHBOARD_SSO_NEWYORK' },
  { key: 'qrt', label: 'Quel Robot Tondeuse', host: 'quel-robot-tondeuse.com', env: 'DASHBOARD_SSO_QRT' },
  { key: 'videoprojecteur', label: 'Meilleur Vidéoprojecteur', host: 'meilleur-videoprojecteur.fr', env: 'DASHBOARD_SSO_VIDEOPROJECTEUR' },
  { key: '10min', label: '10minlanguages', host: '10minlanguages.com', env: 'DASHBOARD_SSO_10MIN' },
]
