export const GOOGLE_PROVIDER = 'google';
export const APPLE_PROVIDER = 'apple';

const providerConfig = {
  [GOOGLE_PROVIDER]: {
    label: 'Google',
    envKey: 'VITE_ENABLE_GOOGLE_AUTH',
    defaultEnabled: true,
  },
  [APPLE_PROVIDER]: {
    label: 'Apple',
    envKey: 'VITE_ENABLE_APPLE_AUTH',
    defaultEnabled: false,
  },
};

function parseBooleanEnv(value, fallback) {
  if (typeof value !== 'string') {
    return fallback;
  }

  const normalized = value.trim().toLowerCase();

  if (['true', '1', 'yes', 'on'].includes(normalized)) {
    return true;
  }

  if (['false', '0', 'no', 'off'].includes(normalized)) {
    return false;
  }

  return fallback;
}

export function getOAuthProviderLabel(provider) {
  return providerConfig[provider]?.label || provider;
}

export function isOAuthProviderEnabled(provider) {
  const config = providerConfig[provider];

  if (!config) {
    return false;
  }

  return parseBooleanEnv(import.meta.env[config.envKey], config.defaultEnabled);
}

export function getEnabledOAuthProviders({ includeApple = true } = {}) {
  return Object.keys(providerConfig).filter((provider) => {
    if (!includeApple && provider === APPLE_PROVIDER) {
      return false;
    }

    return isOAuthProviderEnabled(provider);
  });
}
