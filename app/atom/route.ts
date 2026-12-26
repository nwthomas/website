import { formatUTCTimestampToISOString } from "@/app/utils/dates";
import { escapeXml } from "@/app/utils/xml";
import { MAX_ATOM_ITEMS } from "@/app/utils/constants";
import { Post } from "@/app/(writing)/utils/types";
import postsJson from "@/app/(writing)/posts.json";

export function GET() {
  const posts = (postsJson.posts as Post[])
    .filter((post) => !post.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const updated = posts[0] ? formatUTCTimestampToISOString(posts[0].date) : new Date().toISOString();

  const entries = posts
    .slice(0, MAX_ATOM_ITEMS)
    .map(
      (post) => `<entry>
        <id>${escapeXml(post.id)}</id>
        <title>${escapeXml(post.title)}</title>
        <link href="https://nathanthomas.dev/${escapeXml(post.id)}"/>
        <updated>${formatUTCTimestampToISOString(post.date)}</updated>
    </entry>`,
    )
    .join("\n    ");

  return new Response(
    `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
    <title>Nathan Thomas | Writing</title>
    <subtitle>Writing</subtitle>
    <link href="https://nathanthomas.dev/atom" rel="self"/>
    <link href="https://nathanthomas.dev/"/>
    <icon>https://nathanthomas.dev/icon.png</icon>
    <updated>${updated}</updated>
    <id>https://nathanthomas.dev/</id>
    <author>
        <name>Nathan Thomas | Writing</name>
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
