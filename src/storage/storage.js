import EncryptedStorage from "react-native-encrypted-storage";

const TOKEN_KEY = "APP_TOKEN";
const USER_ID_KEY = "USER_ID";

export const saveToken = async (token) => {
  await EncryptedStorage.setItem(TOKEN_KEY, token);
};

export const getToken = async () => {
  return await EncryptedStorage.getItem(TOKEN_KEY);
};

export const clearToken = async () => {
  await EncryptedStorage.removeItem(TOKEN_KEY);
};

export const saveUserId = async (userId) => {
  await EncryptedStorage.setItem(USER_ID_KEY, userId);
};

export const getUserId = async () => {
  return await EncryptedStorage.getItem(USER_ID_KEY);
};

export const clearAll = async () => {
  await EncryptedStorage.clear();
};
