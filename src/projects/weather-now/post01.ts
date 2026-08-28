import { definePost } from '../../lib/factories';

// 1/3 — Units belong to the reader. Pair with iOS; includes the verified
// roundToInt tie-breaking divergence at negative halves.
export default definePost({
  title: 'THE UNIT BELONGS\nTO THE READER',
  highlightWord: 'TO THE READER',
  subtitle: 'Twenty degrees and sixty-eight degrees are the same fact. Ten dollars and ten euros are not.',
  layout: 'comparison',
  quote: 'Ask whether the unit is a property of the value or a property of whoever is looking at it.',
  layoutData: {
    left: {
      title: 'Money — in the model',
      body: [
        '$10 and €10 are different amounts',
        'Currency changes what the value IS',
        'Lose it and the number is meaningless',
        'So it travels with the value',
      ],
    },
    right: {
      title: 'Temperature — at the edge',
      body: [
        '20°C and 68°F are the same reading',
        'The scale changes only how it looks',
        'The domain stores Celsius, always',
        'One formatter, at display',
      ],
    },
    centerLabel: 'same question',
  },
  linkedinContent: `🌡️ WeatherNow — The Unit Belongs to the Reader

Project 14 is the entry-level app in this portfolio: current conditions, an hourly strip, a few days of forecast, loaded from bundled JSON. Deliberately small.

Its first interesting decision is one I argued the opposite way in an earlier project.

In SpendWise I made the case that money should never be a bare number, because the currency is part of the value. Ten dollars and ten euros are different amounts. Strip the currency and the number means nothing, so it belongs in the model and travels with the value everywhere.

Temperature looks like the same problem. It is not.

20°C and 68°F are not two values. They are one physical fact written two ways. The scale is not a property of the temperature — it is a property of the person reading it. Two people looking at the same thermometer disagree about the number and agree about the weather.

So the unit lives at the display boundary, not in the model.

The domain stores Celsius. Always — the DTOs, the mappers, the domain models, the UI state. Nothing anywhere asks what unit a value is in, because there is only one answer. A single object, TemperatureFormatter, does the conversion, and every temperature on screen goes through it.

Two things fall out of that.

Flipping the toggle updates everything at once, because nothing downstream cached a converted value. There is nothing to reconcile.

And the formatter is a pure object with no Android dependency, so the conversion and rounding rules are covered by fast JVM tests with no emulator involved. Pushing a decision to the edge is also what makes it cheap to test.

The rule worth extracting, beyond weather: when a value has a unit, ask who the unit belongs to. If it changes what the value IS — currency, or the timezone attached to a wall-clock time — it belongs in the model. If it only changes how the value is READ — Celsius versus Fahrenheit, kilometres versus miles — it belongs at the edge.

One detail I only found by building this twice. This build uses roundToInt, which breaks ties toward positive infinity, so -0.5°C displays as 0°. The iOS build rounds half away from zero and shows -1°. Same reading, same code path, two different numbers on screen. Tie-breaking is a decision even when you never made it.

Next: the enum that talks to the wire, and how to stop a rename from breaking it.

Open source — GitHub link in the comments.

Where do you keep units — in the model, or at the edge? 👇

#AndroidDev #Kotlin #JetpackCompose #DomainModelling #CleanCode #SoftwareArchitecture #OpenSource #MobileDevelopment #AndroidDeveloper #LearningInPublic`,
});
