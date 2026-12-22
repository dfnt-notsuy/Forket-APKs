const repository = 'dfnt-notsuy/Forket-APKs';
const repoUrl = `https://github.com/${repository}`;
const apiUrl = `https://api.github.com/repos/${repository}`;

export const community = {
  messenger: 'https://m.me/ch/AbaXcHUXBwxUoRIj',
  discord: 'https://discord.gg/47buy9nMGc',
  telegramGroup: 'https://t.me/+9Hh-mUgOejU4ZDI9',
  telegramChannel: 'https://t.me/Forket_Android',
} as const;

export const github = {
  repo: repoUrl,
  releases: `${repoUrl}/releases`,
  issues: `${repoUrl}/issues`,
  api: apiUrl,
  releasesApi: `${apiUrl}/releases?per_page=100`,
  versionJson: `https://raw.githubusercontent.com/${repository}/main/version.json`,
} as const;
