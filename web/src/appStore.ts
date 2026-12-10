export interface PublicAppStoreEnvironment {
  PUBLIC_NINA_APP_STORE_ID?: string;
}

export interface AppStoreListing {
  appStoreID?: string;
  appStoreURL?: string;
  isPublished: boolean;
}

const placeholderPattern =
  /(replace|placeholder|example|todo|tbd|preencher|definir|\$\(|<[^>]+>)/i;
const appStoreIDPattern = /^[1-9][0-9]{5,}$/;

function clean(value: string | undefined): string | undefined {
  const normalized = value?.trim();
  if (!normalized || placeholderPattern.test(normalized)) return undefined;
  return normalized;
}

export function resolveAppStoreListing(
  environment: PublicAppStoreEnvironment,
): AppStoreListing {
  const appStoreID = clean(environment.PUBLIC_NINA_APP_STORE_ID);
  const isPublished = Boolean(appStoreID && appStoreIDPattern.test(appStoreID));

  return {
    appStoreID: isPublished ? appStoreID : undefined,
    appStoreURL: isPublished
      ? `https://apps.apple.com/br/app/id${appStoreID}`
      : undefined,
    isPublished,
  };
}

export const appStoreProviderToken = "129398375";

export type AppStoreCampaign = "site" | "convite";

export function appStoreCampaignURL(
  listing: AppStoreListing,
  campaign: AppStoreCampaign,
): string | undefined {
  if (!listing.appStoreURL) return undefined;
  return `${listing.appStoreURL}?pt=${appStoreProviderToken}&ct=${campaign}&mt=8`;
}

const buildEnvironment = (
  import.meta as ImportMeta & { readonly env?: PublicAppStoreEnvironment }
).env ?? {};

export const appStoreListing = resolveAppStoreListing(buildEnvironment);
