import { definePost } from '../../lib/factories';

// 3/10 — Graphics pass: was a `code` block (duplicated with post07) whose sample
// showed `amount: Double`, contradicting the old title "MONEY IS NOT A DOUBLE".
// The real argument is currency safety, so this is now a trap → fix story.
export default definePost({
  title: 'MONEY IS\nNOT A\nNUMBER',
  highlightWord: 'NUMBER',
  subtitle:
    'The first thing I modeled in a finance app was not a screen. It was a type.',
  layout: 'pitfall',
  quote:
    'A type can enforce a rule that a comment can only describe.',
  layoutData: {
    trap: {
      title: 'val total: Double',
      body: 'An amount and its currency travelling as two loose values that nothing keeps together.',
    },
    consequence: {
      title: 'USD + EUR compiles',
      body: 'Nothing stops you adding one currency to another. The total is wrong and no one is told.',
    },
    fix: {
      title: 'data class Money',
      body: 'Amount and currency in one type, with require(currency == other.currency) on every operation.',
    },
    note: 'One type now backs the dashboard balance, budget limits, account balances and every report.',
  },
  linkedinContent: `💵 SpendWise — Why Money Is Not Just a Number

The first thing I modeled in SpendWise wasn't a screen. It was a type.

Most finance code starts like this:

val total: Double = 249.99

That works until the app grows. Then you notice:

→ Nothing stops you from adding USD to EUR
→ A raw number carries no meaning on its own
→ Every screen invents its own formatting
→ Currency rules live in comments instead of in code

So SpendWise has one small type that every amount passes through:

data class Money(val amount: Double, val currency: String)

With two operators and one guard:

- plus() and minus() keep the arithmetic readable
- require(currency == other.currency) makes mixing currencies fail loudly instead of quietly producing a wrong number

That single type now backs the dashboard balance, budget limits, account balances, monthly reports, and every total in the app.

The lesson I keep relearning:

A type can enforce a rule that a comment can only describe.

Small domain types are the cheapest architecture decision available. Ten lines of code, and an entire category of bugs stops being possible.

🔗 SpendWise is open source. GitHub link in the comments.

What's the smallest type you've introduced that saved you the most debugging? 👇

#Android #AndroidDevelopment #Kotlin #JetpackCompose #DomainModeling #CleanArchitecture #SoftwareEngineering #MobileDevelopment #OpenSource #LearningInPublic`,
});
