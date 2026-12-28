import { useEffect } from "react";
import { SITE_URL } from "@/lib/links";

export default function SEO({
  title,
  description,
  path,
}: {
  title?: string;
  description?: string;
  path: string;
}) {
  useEffect(() => {
    if (title) document.title = title;
    if (description) {
      let meta = document.querySelector<HTMLMetaElement>(
        'meta[name="description"]'
      );
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "description";
        document.head.appendChild(meta);
      }
      meta.content = description;
    }
  }, [title, description]);

  // React moves this into <head>. index.html has none: it serves every page, so it would be wrong.
  return <link rel="canonical" href={SITE_URL + path} />;
}
