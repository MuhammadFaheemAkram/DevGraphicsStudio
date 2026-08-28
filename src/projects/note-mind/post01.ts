import { definePost } from '../../lib/factories';

// 1/3 — Flow gives cancellation free, but the emission contract was wrong:
// emits accumulated strings where real LLM APIs send deltas.
export default definePost({
  title: 'STREAMING IS FREE,\nTHE CONTRACT IS NOT',
  highlightWord: 'THE CONTRACT IS NOT',
  subtitle: 'Flow handed me cancellation. It could not tell me what an emission should mean.',
  layout: 'code',
  quote: 'The shape you emit is the contract. Get it wrong and the one-line swap becomes a rewrite.',
  layoutData: {
    language: 'kotlin',
    filename: 'data/ai/FakeAiService.kt',
    code: `override fun streamResponse(
    request: AiRequest,
    note: Note,
): Flow<String> = flow {
    val response = generateResponse(request, note)
    val tokens = TOKEN_REGEX.findAll(response)
        .map { it.value }.toList()
    val accumulated = StringBuilder()

    tokens.forEach { token ->
        delay(config.delayMillis)
        accumulated.append(token)
        emit(accumulated.toString())   // everything so far
    }
}`,
    caption: 'Every real streaming LLM API sends deltas. This sends the running total.',
  },
  linkedinContent: `📤 NoteMind — Streaming Is Free, the Contract Is Not

Project 13 is a notes app with an AI assistant: summarize a note, pull out action items, ask a question and watch the answer type itself out.

There is no LLM in it. No API key, no backend. The assistant is a local engine behind an AiService interface, and everything it returns is a Flow of String.

Kotlin makes the hard part free, and it is worth naming exactly how much it gives you.

A Flow is cold, so nothing runs until someone collects. Cancellation needs no code at all — collect it in a coroutine, cancel that coroutine, and the producer stops, because delay is a cancellation point. On iOS I had to wire that by hand: build the stream, hold a reference to the producing task, and cancel it from the stream's termination handler. Here the language already did it.

So the mechanics were free. The contract was not, and I got it wrong.

Look at the emission: accumulated.append(token) then emit(accumulated.toString()). Every emission carries the entire answer so far, not the new piece.

That is genuinely nicer to consume. The UI does not append, it just assigns — no ordering bugs, no partial-state handling, and a dropped emission self-heals because the next one carries everything.

It is also not what a real model sends. Every streaming LLM API — OpenAI, Anthropic — emits deltas. The wire format is incremental.

Which quietly undermines the whole premise of the exercise. The point of putting a fake behind an interface is that the real one drops in later without touching consumers. But a consumer written against accumulated strings has learned the wrong contract. Swapping in a real model means either changing every consumer, or writing an adapter that accumulates deltas on the way in — small, and exactly the kind of small thing the architecture existed to prevent.

There is a performance footnote too: building the running total this way allocates a new String per token, so a long answer is quadratic in the number of tokens. Invisible at this size, not free at a real one.

The iOS build emits deltas and is the more honest seam. Same fortnight, same design intent, one wrong assumption about what an emission means.

The lesson I am keeping: when you build against a dependency you do not have yet, the things you get wrong are not the architecture. They are the contract details — what an emission means, what arrives first, what happens on cancel. Those decide whether the integration is one line or a fortnight.

Next: what my fake AI actually computes, which is nothing.

Open source — GitHub link in the comments.

Deltas or accumulated — which does your streaming UI consume? 👇

#AndroidDev #Kotlin #Coroutines #Flow #AI #Streaming #SoftwareArchitecture #OpenSource #AndroidDeveloper #LearningInPublic`,
});
