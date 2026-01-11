declare module 'react-native-config' {
  export interface NativeConfig {
    APP_ENV?: string;
    API_BASE_URL?: string;
    API_TIMEOUT?: string;
    ENABLE_LOGGING?: string;
    ENABLE_DEBUG_MENU?: string;
    APP_NAME?: string;
  }

  export const Config: NativeConfig;
  export default Config;
}
