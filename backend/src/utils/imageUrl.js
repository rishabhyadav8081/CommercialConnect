export function normalizeImageUrl(value) {
  let url = String(value || "").trim();
  if (!url) return "";
  if (!/^https?:\/\//i.test(url)) url = `https://${url}`;

  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (driveMatch)
    return `https://drive.google.com/uc?export=view&id=${driveMatch[1]}`;
  if (/dropbox\.com/i.test(url))
    return url
      .replace("www.dropbox.com", "dl.dropboxusercontent.com")
      .replace(/[?&]dl=0/i, "");

  try {
    return new URL(url).toString();
  } catch {
    return "";
  }
}
