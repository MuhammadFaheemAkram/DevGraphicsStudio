import type { DevGraphicPost } from '../types/post';

const post22 = {
  title: 'A USE CASE\nIS A NAME FOR\nINTENT',
  highlightWord: 'INTENT',
  subtitle: 'The name should say what the app is trying to do.',
  layout: 'code',
  quote: 'A use case is useful when it turns a technical action into product language.',
  postNumber: { current: 22, total: 24 },
  layoutData: {
    language: 'kotlin',
    filename: 'SaveArticleUseCase.kt',
    code: `class SaveArticleUseCase(
    private val repository: ArticleRepository
) {
    suspend operator fun invoke(articleId: ArticleId): SaveResult {
        return repository.save(articleId)
    }
}`,
    caption: 'Small classes can carry big meaning when the boundary is real.',
  },
} satisfies DevGraphicPost;

export default post22;
