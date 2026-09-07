import AsyncStorage from "@react-native-async-storage/async-storage";
const API_URL = process.env.EXPO_PUBLIC_API_URL ?? "http://10.0.2.2:3000/api";
export type CaptureSlot = {
  id: string;
  captureType: string;
  label: string;
  instruction: string;
  exampleImageUrl?: string;
  required: boolean;
  order: number;
};
export type AssessmentTemplate = {
  id: string;
  name: string;
  version: number;
  slots: CaptureSlot[];
};
export type ContentItem = {
  id: string;
  kind: "tip" | "article";
  title: string;
  excerpt?: string;
  body?: string;
  category?: string;
  thumbnailUrl?: string;
  readingMinutes: number;
};
export async function request(path: string, options: RequestInit = {}) {
  const token = await AsyncStorage.getItem("accessToken");
  const headers = new Headers(options.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (!(options.body instanceof FormData))
    headers.set("Content-Type", "application/json");
  const response = await fetch(`${API_URL}${path}`, { ...options, headers });
  const data = await response.json().catch(() => ({}));
  if (!response.ok)
    throw new Error(data.message ?? data.error ?? "Request failed");
  return data;
}
export const getActiveTemplate = () =>
  request("/assessment-templates/active") as Promise<AssessmentTemplate>;
export const getAnalysis = (id: string) => request(`/analyses/${id}`);
export const getProfile = () => request("/auth/me");
export const getSummary = () => request("/home/summary");
export const getContent = (kind: "tip" | "article", limit?: number) =>
  request(`/content?kind=${kind}${limit ? `&limit=${limit}` : ""}`) as Promise<
    ContentItem[]
  >;
export const getContentItem = (id: string) =>
  request(`/content/${id}`) as Promise<ContentItem>;
export const getHistory = () => request("/analyses");
export async function submitAnalysis(
  templateId: string,
  images: Record<string, string>,
) {
  const body = new FormData();
  const slotIds = Object.keys(images);
  body.append("templateId", templateId);
  body.append("slotIds", JSON.stringify(slotIds));
  slotIds.forEach((slotId) =>
    body.append("files", {
      uri: images[slotId],
      type: "image/jpeg",
      name: `${slotId}.jpg`,
    } as unknown as Blob),
  );
  return request("/analyses", { method: "POST", body });
}
