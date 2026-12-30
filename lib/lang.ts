import "server-only";
import { cookies } from "next/headers";
import { LANG_COOKIE, toLang } from "./i18n";

export const currentLang = async () => toLang((await cookies()).get(LANG_COOKIE)?.value);
