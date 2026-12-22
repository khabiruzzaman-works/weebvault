import type { Context } from "hono";
import { App_error, App_response } from "../../../utils/app_outcome_handler.ts";
import anime_search_by_title_service from "../service/anime_search_by_title.service.ts";


export default async function anime_search_title_controller(c:Context) {
  const title =  c.req.query("title");
  const page:number =  Math.max(1,Number(c.req.query("page"))) || 1;
  const limit:number = 20;
  const skip:number = (page - 1) * limit;

  if (!title || title.trim() === "") { throw new App_error("must have a title", 400, "VALIDATION_ERROR") }
  const {anime_searches, total_anime} = await anime_search_by_title_service({ title, skip, limit });
  return new App_response("search is successful", 200, {
    anime_searches,
    total_anime,
    page,
    limit,
    total_page:Math.ceil( total_anime / limit),
  }).send_response(c);
}
