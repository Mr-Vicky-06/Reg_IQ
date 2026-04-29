import { Mark, mergeAttributes } from '@tiptap/core';

export const ComplianceMark = Mark.create({
  name: 'complianceMark',

  addAttributes() {
    return {
      severity: {
        default: 'MINOR', // BLOCKER | MAJOR | MINOR
      },
      issue_id: {
        default: null,
      }
    };
  },

  parseHTML() {
    return [
      {
        tag: 'span[data-type="compliance-issue"]',
      },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    // Styling matches severity
    const severity = HTMLAttributes.severity as string;
    let borderColor = 'border-yellow-500/50';
    
    if (severity === 'BLOCKER') borderColor = 'border-red-500/50';
    if (severity === 'MAJOR') borderColor = 'border-orange-500/50';

    return [
      'span',
      mergeAttributes(HTMLAttributes, {
        'data-type': 'compliance-issue',
        class: `border-b-2 border-dotted cursor-pointer hover:bg-white/5 transition-colors ${borderColor}`,
        title: 'Click to view compliance issue',
      }),
      0, // 0 indicates where the content goes
    ];
  },
});
