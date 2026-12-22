import Anime from "../model/anime.model.ts";
import type { Anime_type } from "../model/anime.model.ts";

export default async function anime_search_by_id_service(ani_id:number):Promise<Anime_type | null> {
  const anime_search = await Anime.findOne({ani_id}).lean();
  return anime_search;
}
