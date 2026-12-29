import { BOOKMARKS } from "@/app/bookmarks/bookmarks";
import { formatUTCTimestampToISOString } from "@/app/utils/dates";
import { escapeXml } from "@/app/utils/xml";
import { MAX_ATOM_ITEMS } from "@/app/utils/constants";

export function GET() {
  const updated = BOOKMARKS[0] ? formatUTCTimestampToISOString(BOOKMARKS[0].date) : new Date().toISOString();

  const entries = BOOKMARKS.slice(0, MAX_ATOM_ITEMS)
    .map(
      (bookmark) => `<entry>
        <id>${escapeXml(bookmark.id)}</id>
        <title>${escapeXml(bookmark.title)}</title>
        <link href="${escapeXml(bookmark.url)}"/>
        <updated>${formatUTCTimestampToISOString(bookmark.date)}</updated>
    </entry>`,
    )
    .join("\n    ");

  return new Response(
    `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
    <title>Nathan Thomas | Bookmarks</title>
    <subtitle>Bookmarks</subtitle>
    <link href="https://nathanthomas.dev/bookmarks/atom" rel="self"/>
    <link href="https://nathanthomas.dev/"/>
    <icon>https://nathanthomas.dev/icon.png</icon>
    <updated>${updated}</updated>
    <id>https://nathanthomas.dev/</id>
    <author>
        <name>Nathan Thomas | Bookmarks</name>
        <email>contact@nathanthomas.dev</email>
    </author>
    ${entries}
</feed>`,
    {
      headers: {
        "Content-Type": "application/atom+xml; charset=utf-8",
      },
    },
  );
}
