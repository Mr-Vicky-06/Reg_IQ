import { Node, mergeAttributes } from '@tiptap/core';
import { ReactNodeViewRenderer } from '@tiptap/react';
import { CitationView } from './CitationView';

export const CitationNode = Node.create({
  name: 'citation',
  group: 'inline',
  inline: true,
  atom: true, // It is treated as a single uneditable node

  addAttributes() {
    return {
      chunk_id: { default: null },
      authority: { default: 'FDA' },
      doc_id: { default: null },
      section: { default: null },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'span[data-type="citation"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    return ['span', mergeAttributes({ 'data-type': 'citation' }, HTMLAttributes)];
  },

  addNodeView() {
    return ReactNodeViewRenderer(CitationView);
  },
});
