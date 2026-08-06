import { definePost } from '../../lib/factories';

export default definePost({
  title: 'MONEY IS\nNOT A\nDOUBLE',
  highlightWord: 'DOUBLE',
  subtitle:
    'The first thing I modeled in a finance app was not a screen. It was a type.',
  layout: 'code',
  quote:
    'A type can enforce a rule that a comment can only describe.',
  layoutData: {
    language: 'kotlin',
    filename: 'Money.kt',
    code: `data class Money(
    val amount: Double,
    val currency: String,
) {
    operator fun plus(other: Money): Money {
        require(currency == other.currency) {
            "Cannot add money with different currencies."
        }
        return copy(amount = amount + other.amount)
    }
}`,
    caption: 'Every total in the app passes through this type. Mixing currencies fails loudly.',
  },
  linkedinContent: `💵 SpendWise — Why Money Is Not a Double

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
