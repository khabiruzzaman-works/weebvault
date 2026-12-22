import type { Context } from "hono";
import { App_error, App_response } from "../../../utils/app_outcome_handler.ts";
import anime_search_by_genre_service from "../service/anime_search_by_genre.service.ts";

export default async function anime_search_by_genre_controller(c:Context) {
  const genre = c.req.query("genre");
  const page:number =  Math.max(1,Number(c.req.query("page"))) || 1;
  const limit:number = 20;
  const skip:number = (page - 1) * limit;

  if (!genre) {
    throw new App_error("have put a genre", 400, "VALIDATION_ERROR");
  }

  const {anime_searches ,total_anime} = await anime_search_by_genre_service({ genre, skip, limit });

 return new App_response("anime search by genre is successfull", 200, { anime_searches,total_anime,page,limit,total_page:Math.ceil( total_anime / limit), }).send_response(c);

}
