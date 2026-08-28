import { definePost } from '../../lib/factories';

// 3/3 — The thing Android's fake does better: it can fail mid-stream, wired to a
// real settings toggle. Verified: SettingsAiSimulationConfigProvider is the bound impl.
export default definePost({
  title: 'A FAKE THAT\nCAN FAIL',
  highlightWord: 'CAN FAIL',
  subtitle: 'Half an answer on screen, then an error. That path needs a way to be reached.',
  layout: 'flow',
  quote: 'A fake that only ever succeeds has tested the half of your UI that was never going to break.',
  layoutData: {
    steps: [
      { label: 'Settings toggle', detail: 'simulateAiErrors, persisted in DataStore' },
      { label: 'Config provider reads it', detail: 'Per run — not captured at construction' },
      { label: 'Stream starts normally', detail: 'Tokens emit with the configured delay' },
      { label: 'Throws at token 3', detail: 'minOf(2, lastIndex) — mid-stream, not at the start' },
      { label: 'Flow terminates', detail: 'The collector sees the exception' },
      { label: 'UI keeps the partial text', detail: 'Error beside the answer, not instead of it' },
    ],
  },
  linkedinContent: `💥 NoteMind — A Fake That Can Fail

The last post was about what this app's fake AI does badly. This one is about the thing it does better than the iOS build, and I only noticed by comparing them.

It can fail on purpose, mid-stream.

There is a simulateAiErrors flag in settings, persisted in DataStore. When it is on, the fake service streams normally and then throws at token index minOf(2, lastIndex) — a few tokens in, deliberately not at the start.

That specific choice is the interesting part.

Failing before the first token is easy to handle and easy to test. You show an error, you show nothing else, done. Failing after three tokens is the case that actually breaks UIs: there is already text on screen. Now the screen has to answer questions it never had to answer before. Do you keep the partial answer or throw it away? Where does the error message go — in place of the text, or beside it? Is the Stop button still a Stop button, or is it a Retry button now? Does the half-answer get persisted to history, or discarded?

None of those questions come up if your fake only ever succeeds. Which is the default state of almost every fake I have written.

Two implementation details worth stealing.

The flag is read per run, not captured at construction. The config provider is a suspend function called at the top of each stream, so flipping the toggle in settings affects the very next request. Capturing it in the constructor would have meant restarting the app to change it, which is exactly how a debug affordance ends up unused.

It is wired to something a human can actually reach. There is a DefaultAiSimulationConfigProvider that always returns errors-off, and Hilt does not bind it — it binds the settings-backed one. That distinction matters more than it looks. I have shipped a project in this series where the offline simulation had no caller anywhere in the codebase, so the entire failure path was unreachable and therefore untested. Here the toggle is real.

The iOS build has no equivalent. Its AIRunOptions carries chunk pacing and nothing else, so the only way to see a failed stream over there is to edit the engine. That is a gap, and it is going in the roadmap.

The general rule: a fake exists to let you reach states the real thing reaches. Success is the state you were always going to test. Build the failure in, wire it to a switch, and put the switch somewhere you will actually flip it.

That is NoteMind. Three posts on this side, five on iOS — because this build genuinely did less, and pretending otherwise would be its own kind of fake.

Open source — GitHub link in the comments.

Can your fakes fail? And can you turn it on without a rebuild? 👇

#AndroidDev #Kotlin #Coroutines #Testing #AI #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
