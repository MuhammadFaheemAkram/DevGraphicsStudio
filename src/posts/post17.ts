import type { DevGraphicPost } from '../types/post';

const post17 = {
  title: 'IOS PATTERNS\nCAN SHARPEN\nANDROID THINKING',
  highlightWord: 'ANDROID',
  subtitle: 'Good mobile architecture rhymes across platforms.',
  layout: 'code',
  quote: 'Different platforms often teach the same design lesson from different angles.',
  postNumber: { current: 17, total: 24 },
  layoutData: {
    language: 'swift',
    filename: 'ProfileViewModel.swift',
    code: `final class ProfileViewModel: ObservableObject {
    @Published private(set) var state = ProfileState()

    func refresh() async {
        state = await repository.loadProfile()
    }
}`,
    caption: 'State ownership is not an Android-only concern.',
  },
} satisfies DevGraphicPost;

export default post17;
