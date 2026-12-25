import type { Locale } from "@/i18n/landing-copy";
import { Chrome } from "../scenes/Coast";
type Props = { locale: Locale; path?: string; action?: "app" | "submit" };
export function WebsiteHeader({ locale, path = "" }: Props) {
  return <Chrome locale={locale} path={path}/>;
}
