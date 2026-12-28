import { useEffect } from "react";
import { SITE_URL } from "@/lib/links";

export default function SEO({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  useEffect(() => {
    document.title = title;
    // index.html always has this tag.
    document.querySelector<HTMLMetaElement>('meta[name="description"]')!.content =
      description;
  }, [title, description]);

  // React moves this into <head>. index.html has none: it serves every page, so it would be wrong.
  return <link rel="canonical" href={SITE_URL + path} />;
}
