const files = import.meta.glob<string>("../icons/ocha/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
});

const icons: Record<string, string> = Object.fromEntries(
  Object.entries(files).map(([path, svg]) => [
    path.slice(path.lastIndexOf("/") + 1, -".svg".length),
    svg
      .replace(/fill="#[0-9a-f]{3,6}"/gi, 'fill="currentColor"')
      .replace("<svg ", '<svg aria-hidden="true" focusable="false" '),
  ]),
);

export function icon(name?: string | null) {
  return (name && icons[name]) || "";
}
