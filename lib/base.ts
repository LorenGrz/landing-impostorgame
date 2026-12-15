// The Pages site lives under /landing-impostorgame; next.config.js sets the same basePath.
// next/image with `unoptimized: true` and plain public/ URLs do not get it on their own.
export const BASE = process.env.GITHUB_ACTIONS ? '/landing-impostorgame' : '';

export const GAME_URL = 'https://lorengrz.github.io/ImpostorGame/';
export const REPO_URL = 'https://github.com/LorenGrz/ImpostorGame';
export const PORTFOLIO_URL = 'https://lorengrz.github.io/';
export const SITE_URL = 'https://lorengrz.github.io/landing-impostorgame/';
