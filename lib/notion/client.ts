import { Client } from "@notionhq/client";

const token = process.env.NOTION_API_KEY?.trim() || process.env.NOTION_SECRET?.trim();

export const Notionclient = new Client({ auth: token });
