// Compiles a post's MDX at build time (static export), so no MDX compiler or runtime ships to the browser.
import { evaluate } from '@mdx-js/mdx';
import type { MDXContent } from 'mdx/types';
import * as runtime from 'react/jsx-runtime';
import remarkGfm from 'remark-gfm';
import { remarkGlossary } from './remark-glossary';
import { remarkHeadingIds, type TocItem } from './remark-headings';
import { remarkMermaid } from './remark-mermaid';

export interface CompiledPost {
  readonly Content: MDXContent;
  readonly toc: readonly TocItem[];
}

export async function compilePost(body: string, file: string): Promise<CompiledPost> {
  const toc: TocItem[] = [];
  try {
    const mod = await evaluate(body, {
      ...runtime,
      remarkPlugins: [remarkGfm, remarkMermaid, remarkGlossary, [remarkHeadingIds, { toc }]],
    });
    return { Content: mod.default, toc };
  } catch (error) {
    throw new Error(`${file}: MDX compile failed: ${error instanceof Error ? error.message : String(error)}`);
  }
}
