import { cacheLife } from "next/cache";

export const createdBoard = { name: "Created By Me", slug: "created-by-me" };
export const savedBoards = [
  { name: "Background", slug: "background" },
  { name: "Branding color", slug: "branding-color" },
  { name: "Design Inspo", slug: "design-inspo" },
  { name: "Hangry", slug: "hangry" },
  { name: "Motion graphics", slug: "motion-graphics" },
  { name: "PFP", slug: "pfp" },
  { name: "Shader", slug: "shader" },
  { name: "Spider-man wallpapers", slug: "spider-man-wallpapers" },
  { name: "Wallpaper", slug: "wallpaper" },
];

export function boardUrl(slug: string) {
  return `https://uk.pinterest.com/razeevascx/${slug}/`;
}

type Picture = { url: string; width: number; height: number };
type BoardItem = {
  type: string;
  id: string;
  images?: Record<string, Picture>;
  title?: string;
  alt_text?: string;
};

export async function getBoardPins({ name, slug }: typeof createdBoard) {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 86400 });

  try {
    const response = await fetch(boardUrl(slug), { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`Pinterest returned ${response.status}`);
    const html = await response.text();
    const props = html.match(/<script\b[^>]*\bid="__PWS_INITIAL_PROPS__"[^>]*>([\s\S]*?)<\/script>/)?.[1];
    if (!props) throw new Error("Missing Pinterest page data");

    const state = JSON.parse(props).initialReduxState;
    const board = Object.values<{ owner?: { username: string }; url: string; privacy: string }>(
      state.boards,
    ).find((item) => item.url === `/razeevascx/${slug}/`);
    if (board?.owner?.username !== "razeevascx" || board.privacy !== "public") return [];

    const feeds: Record<string, { data: BoardItem[] }> =
      state.resources.BoardFeedResource;
    const items = Object.values(feeds)[0]?.data;
    if (!Array.isArray(items)) throw new Error("Missing Pinterest board feed");

    return items.flatMap(({ type, id, images, alt_text, title }, index) => {
      if (type !== "pin" || !id) return [];
      const image = images?.["736x"] ?? images?.["474x"] ?? images?.orig ?? images?.["236x"];
      if (!image?.url.startsWith("https://i.pinimg.com/")) return [];
      return [{
        id,
        image,
        title: alt_text?.trim() || title?.trim() || `${name} – Pin ${index + 1}`,
      }];
    });
  } catch (error) {
    console.error(`Could not load the ${name} board`, error);
    cacheLife({ stale: 30, revalidate: 60, expire: 300 });
    return [];
  }
}
