import { definePost } from '../../lib/factories';

// 4/4 — The honest bill, with verified numbers: feed feature 8 files / 615 LOC
// (MVI) vs 5 files / 390 LOC (MVVM). Plus what MVVM was already fine at.
export default definePost({
  title: 'SAME FEATURE,\nFIFTY-EIGHT PERCENT MORE CODE',
  highlightWord: 'FIFTY-EIGHT PERCENT MORE CODE',
  subtitle: 'I measured the same feed screen in both architectures. Here is the bill.',
  layout: 'metrics',
  quote: 'Architectures do not remove cost. They move it somewhere you would rather pay it.',
  layoutData: {
    metrics: [
      { label: 'Files in the feed feature', before: '5', after: '8' },
      { label: 'Lines in the feed feature', before: '390', after: '615' },
      { label: 'Places state can change', before: '4 methods', after: '1 when' },
      { label: 'Mocks needed to test a transition', before: 'Several', after: 'None' },
    ],
  },
  linkedinContent: `🧾 ConnectHub MVI — Same Feature, 58% More Code

Closing this one with numbers, because an architecture comparison that only lists the wins is marketing.

I measured the feed feature in both editions of ConnectHub. Same screen, same behaviour, same fake API.

MVVM: 5 files, 390 lines. FeedScreen, FeedViewModel, FeedUiState, FeedUiMapper, PostUiModel.

MVI: 8 files, 615 lines. The same five, plus FeedIntent, FeedResult and FeedReducer.

Three extra files and 58% more code for identical behaviour. That is the tax, and anyone who tells you MVI is free has not counted.

What the tax buys, in the order I actually value it:

State changes in one place. Four methods mutating flags became one when over eight results. Debugging a wrong flag went from reading a file to reading a function.

Tests without a harness. Nine reducer test files, none of them mocking anything, because a pure function needs no fake repository and no dispatcher rule.

Illegal states got harder to write. Not impossible — that would need better types — but you cannot set isLoading from three unrelated places any more.

Now the part I want to be straight about, because I do not think MVI won everywhere.

MVVM was already fine for most of this app. The settings screen has three toggles and no shared state. Its MVI version has an Intent, a Result, a Reducer and an Effect wrapped around what a view model did in a line, and it is not better — it is more ceremony around the same behaviour, and a new developer takes longer to read it.

MVVM was fine for onboarding. A view model is a class with a StateFlow and some methods. Any Android developer reads that on day one. MVI needs a mental model first, and until it lands, every file looks like indirection.

MVVM was fine for one-off screens. The payoff here is proportional to how many things mutate the same state. On the feed — likes, bookmarks, refresh, pagination, errors all touching one list — it earns its keep. On a form, it does not.

The takeaway I would actually defend: unidirectional flow made three things explicit that MVVM let me leave implicit — where state changes, what runs the work, and what is on screen. I could do all three in MVVM. I just had to choose to, and nothing told me when I stopped.

So: MVI on the two or three screens where state is genuinely shared. MVVM on the rest, without apologising for it.

That is project 12. First one where I rebuilt something I had already shipped, and the first where the output was a comparison rather than a feature.

Open source — GitHub link in the comments.

Where is your line for reaching past MVVM? 👇

#AndroidDev #Kotlin #MVI #MVVM #JetpackCompose #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
