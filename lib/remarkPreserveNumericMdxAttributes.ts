import type { Root } from 'mdast';
import type {} from 'mdast-util-mdx-jsx';
import { visit } from 'unist-util-visit';

export default function remarkPreserveNumericMdxAttributes() {
  return (tree: Root) => {
    visit(tree, (node) => {
      if (node.type !== 'mdxJsxFlowElement' && node.type !== 'mdxJsxTextElement') {
        return;
      }
      if (node.name !== 'img' && node.name !== 'Toggle') return;

      for (const attribute of node.attributes) {
        if (attribute.type !== 'mdxJsxAttribute') continue;
        const expression = attribute.value;
        if (!expression || typeof expression === 'string') continue;

        const value = expression.value.trim();
        const isDimension =
          node.name === 'img' &&
          (attribute.name === 'width' || attribute.name === 'height') &&
          /^[1-9]\d*$/.test(value) &&
          Number.isSafeInteger(Number(value));
        const isLevel =
          node.name === 'Toggle' &&
          attribute.name === 'level' &&
          /^[123]$/.test(value);

        // Serialize only presentation literals before next-mdx-remote drops expressions.
        if (isDimension || isLevel) attribute.value = value;
      }
    });
  };
}
