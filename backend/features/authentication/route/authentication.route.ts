import { Hono } from "hono";
import { register_controller } from "../controller/register.controller.ts";
import login_controller from "../controller/login.controller.ts";
import { authentify } from "../../../middlewares/authentify.middleware.ts";
import refresh_token_controller from "../controller/refresh_tokens.controller.ts";

const route = new Hono();

route.post("/register", register_controller);
route.post("/login", login_controller);
route.post("/refresh-tokens", refresh_token_controller);

export default route;
