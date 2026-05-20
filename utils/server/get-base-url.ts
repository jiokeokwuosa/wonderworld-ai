import { headers } from "next/headers";

export async function getServerBaseUrl(): Promise<string> {
  const headersList = await headers();
  const host = headersList.get("host");

  if (host) {
    const protocol = headersList.get("x-forwarded-proto") ?? "http";
    return `${protocol}://${host}`;
  }

  return process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
}
