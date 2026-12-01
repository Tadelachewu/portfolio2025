export const PROJECTS_PER_PAGE = 6;
export const POSTS_PER_PAGE = 6;

// Reads ?page=N for paginated lists; anything missing or invalid means the first page.
export function pageFromSearchParam(value: string | string[] | undefined): number {
  const page = Number(Array.isArray(value) ? value[0] : value);
  return Number.isInteger(page) && page > 1 ? page : 1;
}
