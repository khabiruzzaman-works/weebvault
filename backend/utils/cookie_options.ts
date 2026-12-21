import variables from "../config/ENV_VARIABLES.ts";
import type { CookieOptions } from "hono/utils/cookie";


const is_prod = variables.NODE_ENV === "production";
export  const cookie_options:CookieOptions = {
  httpOnly: true,
  secure: is_prod,
  sameSite: is_prod ? "none" : "lax",
  maxAge: 15 * 24 * 60 * 60 ,
};
