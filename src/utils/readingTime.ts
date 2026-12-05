/**
 * Calculates the estimated reading time for a given piece of text.
 * Strips markdown/MDX syntax before counting words for a more accurate result.
 *
 * @param body - Raw markdown/MDX string content
 * @param wordsPerMinute - Average reading speed for Latin text (default: 200 wpm)
 * @param cjkCharsPerMinute - Average reading speed for CJK characters (default: 400 cpm)
 * @param codeLinesPerMinute - Average reading speed for code blocks (default: 40 lines/min)
 * @returns Formatted string like "3 min read" or "< 1 min read"
 */
export function getReadingTime(
  body: string,
  wordsPerMinute = 200,
  cjkCharsPerMinute = 400,
  codeLinesPerMinute = 40
): string {
  // Strip frontmatter
  const withoutFrontmatter = body.replace(/^---[\s\S]*?---\n?/, "");

  // Code blocks are stripped from the prose count below, but they still take
  // time to read — count their lines separately.
  const codeLineCount = (
    withoutFrontmatter.match(/```[\s\S]*?```/g) ?? []
  ).reduce(
    (total, block) => total + Math.max(0, block.split("\n").length - 2),
    0
  );

  // Strip common markdown/MDX syntax that isn't real words
  const plainText = withoutFrontmatter
    .replace(/```[\s\S]*?```/g, "") // fenced code blocks
    .replace(/`[^`]*`/g, "") // inline code
    .replace(/!\[.*?\]\(.*?\)/g, "") // images
    .replace(/\[.*?\]\(.*?\)/g, "$1") // links → keep link text
    .replace(/^#{1,6}\s+/gm, "") // headings
    .replace(/[*_~]{1,3}([^*_~]+)[*_~]{1,3}/g, "$1") // bold/italic
    .replace(/^\s*[-*+>|]\s*/gm, "") // lists, blockquotes, tables
    .replace(/\s+/g, " ") // collapse whitespace
    .trim();

  // CJK text has no spaces between words, so count characters separately.
  const cjkCharCount = (plainText.match(/[㐀-䶿一-鿿]/g) ?? [])
    .length;
  const nonCjkText = plainText.replace(
    /[㐀-䶿一-鿿]/g,
    " "
  );
  const wordCount = nonCjkText.split(" ").filter(Boolean).length;
  const minutes = Math.ceil(
    cjkCharCount / cjkCharsPerMinute +
      wordCount / wordsPerMinute +
      codeLineCount / codeLinesPerMinute
  );

  return minutes < 1 ? "< 1 min read" : `${minutes} min read`;
}
