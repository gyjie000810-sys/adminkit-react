import { getPage, site } from "@/lib/site";
import en from "./en.json";
import zhCN from "./zh-cn.json";

export const profilePath = "/pages-profile";

export const english = {
  ...en,
  "profile.metaDescription":
    getPage(profilePath)?.description ?? site.description,
};

export type TranslationKey = keyof typeof english;
export const chinese: Readonly<Record<TranslationKey, string>> = zhCN;
