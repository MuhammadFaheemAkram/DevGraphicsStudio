import { definePost } from '../../lib/factories';

// 2/3 — The honest post: Android's "summarize" is string interpolation. Verified
// against the iOS build's real extractive summarizer.
export default definePost({
  title: 'MY FAKE AI\nCOMPUTES NOTHING',
  highlightWord: 'COMPUTES NOTHING',
  subtitle: 'Summarize returns the title, a colon, and the first 200 characters.',
  layout: 'pitfall',
  quote: 'A fake that computes nothing tests your UI. A fake that computes something tests your thinking.',
  layoutData: {
    trap: {
      title: 'The trap',
      body: 'Build a fake that produces text shaped like the real output, and let the shape stand in for the work.',
    },
    consequence: {
      title: 'What it produces',
      body: 'Summary of X: then a truncated excerpt. Key points: split on punctuation, take the first five. The output does not change with meaning — only with length.',
    },
    fix: {
      title: 'What the other build did',
      body: 'Rank the notes own sentences by term-frequency salience, with part-of-speech tagging and lemmatisation, then restore reading order.',
    },
    note: 'Both are honest demos. Only one of them taught me anything.',
  },
  linkedinContent: `🎭 NoteMind — My Fake AI Computes Nothing

Time to be straight about what this app's AI does, because the README says simulated and that word is doing a lot of work.

Here is the summarize implementation, essentially in full:

"Summary of “${'$'}{note.title}”: ${'$'}{excerpt}"

Where excerpt is the note content, whitespace-normalised, truncated to 200 characters.

That is the whole thing. Key points splits on sentence punctuation and takes the first five. Action items does the same and prefixes each with a checkbox. Improve writing applies sentence casing.

None of it looks at meaning. Change a note's wording without changing its length and the summary is identical. It produces text shaped like AI output and computes nothing.

I want to be fair to it, because there is a real argument for building exactly this.

It exercises everything around the AI: the streaming view, the token-by-token typing effect, loading and error states, the cancel button, persisting the finished answer to Room, the assistant history. For proving those work, a fake that returns plausible text at a realistic pace is exactly enough, and anything cleverer is wasted effort.

But I built the same app on iOS in the same fortnight, and its engine does the work for real. Sentences tokenised with Apple's NaturalLanguage framework, part-of-speech tagged, lemmatised so shipped and shipping count as one concept, then ranked by term-frequency salience and re-sorted back into reading order. Extractive summarization — a modest technique, but a genuine one, and its output actually changes with what you wrote.

Comparing them, two things became obvious.

The Android fake is the better UI harness and the worse portfolio piece. Nobody has ever asked me an interesting question about string interpolation.

And the learning was entirely in the constraints of doing it for real. Working out that a base-form verb equals its own lemma — which is how the iOS build tells "Ship the editor" from "We agreed to ship the editor" — is the one afternoon of this project I would want to talk about in an interview. There was no equivalent afternoon on this side.

What I would do differently: keep the fake transport exactly as it is, and put a real algorithm behind it. Android has no first-party NaturalLanguage equivalent, but term-frequency ranking over sentences needs no framework at all. It is maybe forty lines. I skipped them because the screen already looked finished, which is the actual trap.

An AI-powered app that quietly means string interpolation is the kind of thing that ends a technical interview early. Better to say it out loud first.

Next: the one thing this fake does better than the iOS one.

Open source — GitHub link in the comments.

When you fake a dependency, do you fake the shape or the output? 👇

#AndroidDev #Kotlin #AI #NLP #SoftwareArchitecture #TechnicalDebt #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
