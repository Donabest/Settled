export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "").replace(
  /\/+$/,
  "",
);

export function appUrl(path: string) {
  return `${APP_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
