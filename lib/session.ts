import AsyncStorage from "@react-native-async-storage/async-storage";
export const clearSession = () => AsyncStorage.removeItem("accessToken");
export const hasSession = () => AsyncStorage.getItem("accessToken");
