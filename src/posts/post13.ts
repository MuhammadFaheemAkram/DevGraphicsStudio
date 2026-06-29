import type { LinkedInPost } from '../types/post';

const post13 = {
  title: 'FLUTTER MADE\nME BETTER AT\nANDROID',
  highlightWord: 'BETTER',
  subtitle: 'Cross-platform work sharpens the questions you bring back.',
  layout: 'code',
  quote: 'Learning another stack can make your original stack feel clearer.',
  postNumber: { current: 13, total: 24 },
  layoutData: {
    language: 'dart',
    filename: 'counter_controller.dart',
    code: `class CounterController extends ChangeNotifier {
  int value = 0;

  void increment() {
    value++;
    notifyListeners();
  }
}`,
    caption: 'Different syntax, same question: who owns state?',
  },
} satisfies LinkedInPost;

export default post13;
