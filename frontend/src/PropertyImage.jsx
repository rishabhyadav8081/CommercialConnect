import { useState } from "react";

export const PROPERTY_PLACEHOLDER =
  "/property-placeholder.jpg";

function normalizeSource(source) {
  let url = String(source || "").trim();
  if (!url) return PROPERTY_PLACEHOLDER;
  if (!/^https?:\/\//i.test(url)) url = `https://${url}`;
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (driveMatch)
    return `https://drive.google.com/uc?export=view&id=${driveMatch[1]}`;
  if (/dropbox\.com/i.test(url))
    return url
      .replace("www.dropbox.com", "dl.dropboxusercontent.com")
      .replace(/[?&]dl=0/i, "");
  return url;
}

export default function PropertyImage({ src, alt, className = "", ...props }) {
  const normalizedSource = normalizeSource(src);
  const [failedSource, setFailedSource] = useState("");
  const imageSource =
    failedSource === normalizedSource ? PROPERTY_PLACEHOLDER : normalizedSource;

  return (
    <img
      {...props}
      src={imageSource}
      alt={alt}
      className={className}
      onError={() => setFailedSource(normalizedSource)}
    />
  );
}
