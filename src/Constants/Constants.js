import { MMKV } from "react-native-mmkv";

export const APP_SECURE_DATA = {
  APP_SECURE_KEY: "numino-user-storage",
};

export const USER_STORAGE_DATA = {
  USER_NAME: "MMKV_USER_NAME",
  USER_PASSWORD: "MMKV_USER_PASSWORD",
  USER_BIOMETRIC: "MMKV_USER_BIOMETRIC",
};

export const userSecureStorage = new MMKV({
  id: APP_SECURE_DATA.APP_SECURE_KEY,
  encryptionKey: "numino-test-key",
});
