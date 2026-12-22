import  type { Anime_type } from "../model/anime.model.ts";
import Anime from "../model/anime.model.ts";

type title_search_para = {
  title:string,
  skip:number,
  limit:number,
}
type title_search = Promise<{anime_searches:Anime_type[],total_anime:number}>

export default async function anime_search_by_title_service({title,skip,limit}:title_search_para):title_search {
  const valid_title = title.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").trim();

  const filter = {
    $or: [
      { "title.romaji": { $regex: valid_title, $options: "i" } },
      { "title.english": { $regex: valid_title, $options: "i" } },
      { "title.native": { $regex: valid_title, $options: "i" } },
      { synonyms: { $regex: valid_title, $options: "i" } },
    ],
  };

  const anime_searches = await Anime.find(filter).sort({ popularity: -1, _id: 1 }).skip(skip).limit(limit).lean();
  const total_anime = await Anime.countDocuments(filter);
  return { anime_searches, total_anime };
}
