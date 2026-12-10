import GithubSlugger from 'github-slugger';
import type { Heading, Root } from 'mdast';
import { toString as mdastToString } from 'mdast-util-to-string';
import { visit } from 'unist-util-visit';

export interface TocItem {
  readonly url: string;
  readonly title: string;
  readonly depth: number;
}

interface Options {
  /** Filled with one entry per heading, in document order. */
  readonly toc: TocItem[];
}

/** Gives every heading a GitHub-style id and collects the table of contents at build time. */
export function remarkHeadingIds(options: Options) {
  return (tree: Root): void => {
    const slugger = new GithubSlugger();
    visit(tree, 'heading', (node: Heading) => {
      const title = mdastToString(node).trim();
      if (!title) return;
      const id = slugger.slug(title);
      const data = (node.data ?? {}) as Record<string, unknown>;
      const hProperties = (data.hProperties ?? {}) as Record<string, unknown>;
      node.data = { ...data, hProperties: { ...hProperties, id } } as Heading['data'];
      options.toc.push({ url: `#${id}`, title, depth: node.depth });
    });
  };
}
