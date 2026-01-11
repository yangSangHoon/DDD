import Config from 'react-native-config';

export type Environment = 'development' | 'staging' | 'production';

interface EnvironmentConfig {
  APP_ENV: Environment;
  API_BASE_URL: string;
  API_TIMEOUT: number;
  ENABLE_LOGGING: boolean;
  ENABLE_DEBUG_MENU: boolean;
  APP_NAME: string;
}

// Safe access to Config (handles null/undefined cases)
const safeConfig = Config ?? {};

const parseBoolean = (value: string | undefined): boolean => {
  return value?.toLowerCase() === 'true';
};

const parseNumber = (value: string | undefined, defaultValue: number): number => {
  const parsed = parseInt(value || '', 10);
  return isNaN(parsed) ? defaultValue : parsed;
};

export const env: EnvironmentConfig = {
  APP_ENV: (safeConfig.APP_ENV as Environment) || 'development',
  API_BASE_URL: safeConfig.API_BASE_URL || 'http://localhost:3000/api',
  API_TIMEOUT: parseNumber(safeConfig.API_TIMEOUT, 30000),
  ENABLE_LOGGING: parseBoolean(safeConfig.ENABLE_LOGGING),
  ENABLE_DEBUG_MENU: parseBoolean(safeConfig.ENABLE_DEBUG_MENU),
  APP_NAME: safeConfig.APP_NAME || 'IM26',
};

export const isDev = env.APP_ENV === 'development';
export const isStaging = env.APP_ENV === 'staging';
export const isProd = env.APP_ENV === 'production';

export default env;
