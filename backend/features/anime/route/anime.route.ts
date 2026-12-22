import { Hono } from "hono";
import anime_search_title_controller from "../controller/anime_search_by_title.controller.ts";
import anime_search_by_id_controller from "../controller/anime_serch_by_id.controller.ts";
import anime_search_by_genre_controller from "../controller/anime_search_by_genre.controller.ts";

const route = new Hono();

route.get("/search", anime_search_title_controller);
route.get("/:ani_id",anime_search_by_id_controller);
route.get("/",anime_search_by_genre_controller);


export default route;
