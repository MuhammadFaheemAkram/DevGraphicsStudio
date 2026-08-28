import { definePost } from '../../lib/factories';

// 2/3 — Closed enum, open world. Android stores the wire spelling explicitly and
// matches case-insensitively; iOS relies on implicit raw values. Android did this better.
export default definePost({
  title: 'A CLOSED ENUM MEETS\nAN OPEN WORLD',
  highlightWord: 'AN OPEN WORLD',
  subtitle: 'Strict inside the app. Forgiving at the edge. Those are two different rules.',
  layout: 'code',
  quote: 'A refactor that renames a symbol should not be able to break a payload.',
  layoutData: {
    language: 'kotlin',
    filename: 'domain/model/Condition.kt',
    code: `enum class Condition(val raw: String) {
    CLEAR("clear"),
    CLOUDY("cloudy"),
    RAIN("rain"),
    ;

    companion object {
        // Unknown condition = neutral icon,
        // not a failed screen.
        fun fromRaw(raw: String): Condition =
            entries.firstOrNull {
                it.raw.equals(raw, ignoreCase = true)
            } ?: CLOUDY
    }
}`,
    caption: 'The wire spelling is a property, not the constant name — so renaming CLEAR is safe.',
  },
  linkedinContent: `🔤 WeatherNow — A Closed Enum Meets an Open World

The weather condition is a closed set: clear, cloudy, rain, snow, storm, night. Six values, modelled as an enum so the design system can map every one to an icon and a gradient with no null branch and no else.

That much is standard. Two details around it are not, and one of them is a mistake I made on the other platform.

The wire spelling is stored, not inferred.

CLEAR("clear") rather than relying on the constant's name. It looks redundant — the string is the lowercase name — and that redundancy is the entire point.

Without it, the Kotlin identifier IS the parsing contract. Rename CLEAR to SUNNY because it reads better in the UI code, and suddenly nothing matches "clear" any more. Nothing fails to compile; the rename is internally consistent. Every clear day silently becomes the fallback, and the only symptom is mildly wrong icons that nobody reports.

The iOS build of this app has exactly that bug waiting in it. Swift's String-backed enums derive raw values from case names, and I did not write them out. Same six conditions, one of them a rename away from breaking, and I did not notice until I put the two files side by side.

Parsing is deliberately lenient.

fromRaw falls back to CLOUDY for anything unrecognised, rather than throwing. A condition the app has never heard of is a reason to draw a neutral icon, not a reason to fail the whole screen — one odd string in one hour of a forecast should not cost the user everything else.

That combination is the actual lesson: strict inside, forgiving at the edge. The enum is closed so the UI can be exhaustive and the compiler can force you to handle a new case. The parser is open because the world outside your app does not care what your enum contains.

It also matches case-insensitively, which the iOS build does not — send "Rain" and this build renders rain while iOS renders the fallback. Neither is wrong. Only one of them is written down.

One more edge from the same file, since this is a fundamentals project. Working out "tomorrow" uses Calendar.add rather than adding 86,400,000 milliseconds, because only the calendar knows where the daylight-saving jumps are. Twice a year a day is 23 or 25 hours, and plus-24-hours quietly lands on the wrong one.

Next: the closer, on the two audiences that never show up in a screenshot.

Open source — GitHub link in the comments.

Do you write wire values out, or trust the constant name? 👇

#AndroidDev #Kotlin #DomainModelling #CleanCode #Serialization #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
