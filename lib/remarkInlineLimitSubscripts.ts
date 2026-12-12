import type { Root } from 'mdast';
import type {} from 'mdast-util-math';
import { visit } from 'unist-util-visit';

// Consume verbatim text, escaped characters, and comments as whole tokens.
const texTokens = /\\verb\*?([^A-Za-z\s])[^\r\n]*?\1|\\(?:[A-Za-z]+|[\s\S])|%[^\r\n]*/g;

export default function remarkInlineLimitSubscripts() {
  return (tree: Root) => {
    visit(tree, 'inlineMath', (node) => {
      const value = node.value.replace(
        texTokens,
        (token, _delimiter, offset: number, source: string) =>
          token === '\\lim' &&
          /^\s*_/.test(source.slice(offset + token.length))
            ? '\\lim\\limits'
            : token,
      );
      if (value === node.value) return;

      node.value = value;
      // remark-math also stores the text passed to rehype-katex in hChildren.
      const mathText = node.data?.hChildren?.[0];
      if (mathText?.type === 'text') mathText.value = value;
    });
  };
}
