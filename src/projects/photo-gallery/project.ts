import type { ProjectMeta } from '../../types/project';

export const photoGalleryMeta: ProjectMeta = {
  id: 'photo-gallery',
  name: 'PhotoGallery',
  template: 'v2',
  number: 16,
  tagline: 'A grid that starts a dozen coroutines a frame, and a cancel button that means it.',
  description:
    'Albums, concurrent thumbnail loading and a cancellable batch pass. The engineering subject is structured concurrency — a cache that dedupes in-flight work, a bounded gate, and cancellation that actually stops paying.',
  difficulty: 'Advanced',
  platform: 'Android',
  concepts: ['Coroutines', 'Structured Concurrency', 'Mutex', 'Semaphore', 'Jetpack Compose'],
};
