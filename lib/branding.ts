// Keep previously published CMS articles consistent with the current business.
export function rebrandContent(text: string): string {
  return text
    .replace(/(?:laptap\.in|hulumart\.com)@gmail\.com/gi, "findusedstore@gmail.com")
    .replace(/https?:\/\/(?:www\.)?(?:laptap\.in|hulumart\.com)(?=[:/?#\s)"'<>]|$)/gi, "https://findused.in")
    .replace(/(?<![\w@.])(?:www\.)?(?:laptap\.in|hulumart\.com)\b(?!@)/gi, "findused.in")
    .replace(/\blaptap\b/gi, "FindUsed")
    .replace(/\bhulumart\b(?![.@])/gi, "FindUsed");
}

export function rebrandBlog<T extends object>(post: T): T {
  const result = { ...post };
  for (const key of ["title", "excerpt", "content", "author", "meta_title", "meta_description", "keywords", "featured_image"] as const) {
    if (!(key in result)) continue;
    const value = (result as Record<string, unknown>)[key];
    if (typeof value === "string") (result as Record<string, unknown>)[key] = rebrandContent(value);
    else if (Array.isArray(value)) (result as Record<string, unknown>)[key] = value.map(item => typeof item === "string" ? rebrandContent(item) : item);
  }
  return result;
}
