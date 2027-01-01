interface QuickLink {
  id: string;
  title: string;
  url: string;
}
export const navlink: QuickLink[] = [
  {
    id: "blog",
    title: "Blog",
    url: "/blog",
  },
  { id: "pins", title: "Pins", url: "/pins" },
  { id: "dotfile", title: "Dotfile", url: "/dotfile" },
];
