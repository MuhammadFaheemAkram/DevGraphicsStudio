import { definePost } from '../../lib/factories';

// 3/3 — Closer. Verified: 51 strings in resources (good) but semantics only on
// icons/buttons, so TalkBack reads composite cells as fragments (gap).
export default definePost({
  title: 'TWO AUDIENCES\nYOU FORGET',
  highlightWord: 'YOU FORGET',
  subtitle: 'Neither one shows up in a screenshot, so neither one gets reviewed.',
  layout: 'quoteHero',
  quote: 'A screenshot is the one view of your app where both of these problems are invisible.',
  layoutData: {
    heroStatement: 'I built the same screens twice and each build served a different half.',
    supportText:
      'This build routes 51 strings through resources and is ready for a translator tomorrow. Its TalkBack support stops at icons and buttons, so an hourly cell is read as three fragments.',
    points: [
      'The translator needs strings out of the source',
      'The screen reader hears structure, not layout',
      'Both are invisible in every screenshot you review',
      'Retrofitting either one touches every view you wrote',
    ],
  },
  linkedinContent: `👥 WeatherNow — Two Audiences You Forget

This is the entry-level project in the portfolio, and it taught me something the harder ones did not — because I built the same screens on both platforms and each build forgot a different thing.

There are two people who read your UI and never appear in a design review.

The translator gets your strings as a list, separated from the screens. Anything hardcoded in a composable is invisible to them and ships in English forever.

The screen reader user gets your information as a sequence, not a layout. Everything you communicated through position, colour or an icon has to be said out loud, and anything said twice is noise.

This build handles the first one properly. 51 strings in resources, every visible label going through stringResource, including the content descriptions. Hand it to a translator tomorrow and the work is a file, not an archaeology project.

And its accessibility stops at the easy half.

Icons and buttons have content descriptions. Composite cells do not. An hourly cell is a time, an icon and a temperature stacked together — visually one unit, and to TalkBack three separate stops. Twelve hours on screen is thirty-six swipes, each one a fragment: "3 PM". Swipe. "Rain". Swipe. "14 degrees".

Every individual label is correct. The experience is unusable.

The fix is not more labels. It is deciding what counts as one element — mergeDescendants, or clearAndSetSemantics with a composed description, so the cell announces as "3 PM, Rain, 14°C" in a single stop. Compose gives you the tools; I just never reached for them.

The iOS build of this same app does exactly that, and has zero localization — every string a Swift literal sitting inside a view. Perfect mirror. Same designs, same fortnight, same developer, each build doing one job and skipping the other.

Why I think it happens, having now done it to myself both ways:

Both are invisible in the artifact we actually review. You look at a screenshot, or at the running app with your eyes and your language. Neither the reading order nor the string extraction shows up there. There is no moment where the app looks wrong.

And both get more expensive every day. They are not features you add later — they are properties of every view you have already written.

What costs almost nothing at the start: strings in resources from the first screen, even for a solo English project. And turn TalkBack on once before calling a feature done. Ten minutes, and it is the only way to learn that your hourly strip is thirty-six swipes.

Fourteen projects in, and the smallest app produced the most uncomfortable post.

Open source — GitHub link in the comments.

Which of the two do you skip more often? My answer turned out to depend on the platform. 👇

#AndroidDev #Kotlin #JetpackCompose #Accessibility #TalkBack #Localization #InclusiveDesign #OpenSource #AndroidDeveloper #LearningInPublic`,
});
