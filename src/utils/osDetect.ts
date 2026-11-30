export type OperatingSystem = 'macOS' | 'Windows' | 'unknown';

export function detectOS(): OperatingSystem {
  if (typeof window === 'undefined') return 'unknown';

  const userAgent = window.navigator.userAgent.toLowerCase();
  const platform = (window.navigator.platform || '').toLowerCase();

  if (platform.includes('mac') || userAgent.includes('macintosh') || userAgent.includes('mac os x')) {
    return 'macOS';
  }

  if (platform.includes('win') || userAgent.includes('windows')) {
    return 'Windows';
  }

  return 'unknown';
}

// Direct links to the current release files, so the buttons start the download.
export const APP_VERSION = '2.2.1';
const MACOS_DMG_URL = `https://github.com/JayDev-27/beatrice-voicechanger-macos/releases/download/v${APP_VERSION}/Beatrice.Voice.Changer-${APP_VERSION}-arm64.dmg`;
const WINDOWS_SETUP_URL = `https://github.com/JayDev-27/beatrice-voicechanger-windows/releases/download/v${APP_VERSION}/Beatrice.Voice.Changer.Setup.${APP_VERSION}.exe`;

export function getDirectDownloadUrl(repoName: string, os?: 'macOS' | 'Windows'): string {
  switch (repoName) {
    case 'Beatrice-voicechanger-macos':
      return MACOS_DMG_URL;
    case 'Beatrice-voicechanger-windows':
      return WINDOWS_SETUP_URL;
    case 'Beatrice-trainer-macos':
      return 'https://github.com/JayDev-27/beatrice-trainer-macos/archive/refs/heads/main.zip';
    case 'Beatrice-trainer-windows':
      return 'https://github.com/JayDev-27/beatrice-trainer-windows/archive/refs/heads/main.zip';
    case 'Beatrice-dataset-webui-macos':
      return 'https://github.com/JayDev-27/beatrice-dataset-webui-macos/archive/refs/heads/main.zip';
    case 'Beatrice-dataset-webui-windows':
      return 'https://github.com/JayDev-27/beatrice-dataset-webui-windows/archive/refs/heads/main.zip';
    case 'Beatrice-voice-models':
    case 'SatiricalGuru/beatrice-voice-models':
      return 'https://github.com/JayDev-27/beatrice-voice-models/raw/main/downloads/trump.zip';
    case 'Beatrice-colab':
      return 'https://github.com/JayDev-27/beatrice-colab/archive/refs/heads/main.zip';
    default:
      if (os === 'Windows') {
        return WINDOWS_SETUP_URL;
      }
      return MACOS_DMG_URL;
  }
}



export function getAssetUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  return `${cleanBase}${cleanPath}`;
}
