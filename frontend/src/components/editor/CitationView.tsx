import { NodeViewWrapper } from '@tiptap/react';

export function CitationView(props: any) {
  const { authority, doc_id, section } = props.node.attrs;

  return (
    <NodeViewWrapper className="inline-block mx-1">
      <span 
        className="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wider cursor-pointer transition-colors bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500/40"
        title="Click to view source chunk"
      >
        [{authority} {doc_id} §{section}]
      </span>
    </NodeViewWrapper>
  );
}
