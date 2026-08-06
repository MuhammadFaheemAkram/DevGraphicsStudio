import type { DevGraphicPost } from '../types/post';

const post06 = {
  title: 'NULL\nSAFETY\nMATTERS',
  highlightWord: 'NULL',
  subtitle: 'One Kotlin feature that immediately won me over.',
  layout: 'code',
  quote:
    'The best bugs are the ones that never reach production.',
  postNumber: { current: 6, total: 24 },
  layoutData: {
    language: 'kotlin',
    filename: 'NullSafety.kt',
    code: `val name: String? = null

println(name?.length)`,
    caption: 'The compiler encourages safer code.',
  },
} satisfies DevGraphicPost;

export default post06;