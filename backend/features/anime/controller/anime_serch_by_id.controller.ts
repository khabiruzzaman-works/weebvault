import type { Context } from "hono";
import { App_error, App_response } from "../../../utils/app_outcome_handler.ts";
import anime_search_by_id_service from "../service/anime_search_by_id.service.ts";

export default async function anime_search_by_id_controller(c:Context) {
  const ani_id:number = Number(c.req.param("ani_id"));

  if (!Number.isInteger(ani_id) && ani_id < 1) {
    throw new App_error("the id has to be a number,integar number greater than 1", 400, "VALIDATION_ERROR");
  }

  const anime_search = await anime_search_by_id_service(ani_id);
  return new App_response("anime search by id is successfully",200,{anime_search}).send_response(c);
}
