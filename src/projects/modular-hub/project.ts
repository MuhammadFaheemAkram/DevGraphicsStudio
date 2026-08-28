import type { ProjectMeta } from '../../types/project';

export const modularHubMeta: ProjectMeta = {
  id: 'modular-hub',
  name: 'ModularHub',
  template: 'v2',
  number: 8,
  tagline: 'Fourteen Gradle modules, and a build graph that enforces every boundary.',
  description:
    'A knowledge hub built as a multi-module Gradle project. The engineering subject is module boundaries — convention plugins, features that talk in lambdas instead of imports, and a domain module that cannot import Android at all.',
  difficulty: 'Advanced',
  platform: 'Android',
  concepts: ['Gradle', 'Modularization', 'Jetpack Compose', 'Hilt', 'Convention Plugins', 'Clean Architecture'],
};
