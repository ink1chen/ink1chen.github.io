/**
 * Adds native lazy-loading hints to images rendered from Markdown.
 * Long articles can contain 100+ COS screenshots, and eager loading them
 * blocks the first render after navigation.
 */
type HastNode = {
  type?: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
};

function walk(node: HastNode) {
  if (node.type === "element" && node.tagName === "img") {
    node.properties = node.properties ?? {};
    if (node.properties.loading == null) node.properties.loading = "lazy";
    if (node.properties.decoding == null) node.properties.decoding = "async";
  }

  if (Array.isArray(node.children)) {
    for (const child of node.children) walk(child);
  }
}

export default function rehypeLazyImages() {
  return (tree: HastNode) => walk(tree);
}
