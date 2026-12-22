import type{ Anime_type } from "../model/anime.model.ts";
import Anime from "../model/anime.model.ts";

type genre_search_para = {
  genre:string | undefined,
  skip:number,
  limit:number,
}
type genre_search = Promise<{anime_searches:Anime_type[],total_anime:number}>


export default async function anime_search_by_genre_service(
  { genre, skip, limit }: genre_search_para):genre_search {
  const anime_searches = await Anime.find({
    genres: { $regex: genre, $options: "i" },
  })
    .sort({ popularity: -1, _id: 1 })
    .skip(skip)
    .limit(limit)
    .lean();
  const total_anime = await Anime.countDocuments({
    genres: { $regex: genre, $options: "i" },
  });
  return { anime_searches, total_anime };
}
