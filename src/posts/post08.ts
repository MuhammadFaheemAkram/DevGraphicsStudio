import type { LinkedInPost } from '../types/post';

const post08 = {
  title: 'JAVA STILL\nTEACHES ANDROID\nDISCIPLINE',
  highlightWord: 'JAVA',
  subtitle: 'Verbose code can reveal design pressure.',
  layout: 'code',
  quote: 'Good abstractions survive language changes because their purpose is bigger than syntax.',
  postNumber: { current: 8, total: 24 },
  layoutData: {
    language: 'java',
    filename: 'SessionRepository.java',
    code: `public final class SessionRepository {
    private final SessionDataSource dataSource;

    public SessionRepository(SessionDataSource dataSource) {
        this.dataSource = dataSource;
    }

    public Session load() {
        return dataSource.currentSession();
    }
}`,
    caption: 'Clear ownership is readable in any Android era.',
  },
} satisfies LinkedInPost;

export default post08;
