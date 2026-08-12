import { definePost } from '../../lib/factories';

// 4/7 — NEW concept: WorkManager constructs your Worker, so constructor
// injection needs a custom WorkerFactory. Real: MomentumWorkerFactory wired via
// Configuration.setWorkerFactory in MomentumApp.
export default definePost({
  title: 'WORKMANAGER BUILDS\nYOUR WORKER',
  highlightWord: 'BUILDS',
  subtitle: 'You never call the constructor, so Hilt cannot fill it in for you.',
  layout: 'code',
  quote: 'Dependency injection only works where you control construction.',
  layoutData: {
    language: 'kotlin',
    filename: 'MomentumWorkerFactory.kt',
    code: `@Singleton
class MomentumWorkerFactory @Inject constructor(
    private val notificationService: MomentumNotificationService,
    private val evaluateAchievementRules: EvaluateAchievementRulesUseCase,
    // ...every dependency any worker needs
) : WorkerFactory() {

    override fun createWorker(
        appContext: Context,
        workerClassName: String,
        params: WorkerParameters,
    ): ListenableWorker? = when (workerClassName) {
        HabitReminderWorker::class.java.name ->
            HabitReminderWorker(appContext, params, notificationService, ...)
        else -> null
    }
}`,
    caption: 'Registered once via Configuration.setWorkerFactory in the Application class.',
  },
  linkedinContent: `🏭 Momentum — WorkManager Builds Your Worker

Here's a wall almost everyone hits the first time they combine Hilt and WorkManager.

You write a Worker. It needs a repository. So you do the obvious thing:

class HabitReminderWorker @Inject constructor(...)

And it crashes at runtime.

The reason is simple once you see it: you never construct a Worker. You hand WorkManager a class name, and WorkManager reflectively instantiates it later — possibly in a different process, long after your app was last open. Hilt injects things it constructs. It doesn't control this one.

There are two ways out. The library way is @HiltWorker plus HiltWorkerFactory and @AssistedInject. The explicit way — what Momentum does — is a hand-written WorkerFactory:

→ One @Singleton factory that takes every dependency any worker needs.
→ createWorker() switches on the worker class name and builds the right one by hand.
→ It's registered once in the Application class via Configuration.setWorkerFactory, using the Configuration.Provider interface.

I chose the explicit version deliberately for this project. It's more typing, but the wiring is visible: you can read one file and see exactly which worker gets which dependency. When I was learning how WorkManager actually constructs things, the annotation version hid precisely the mechanism I was trying to understand.

The transferable lesson is bigger than WorkManager: dependency injection only reaches code whose construction you control. Anything the framework instantiates for you — Workers, Activities, Fragments, BroadcastReceivers, ViewModels — needs a bridge. Every one of those has its own flavour of factory, and they all exist for the same reason.

Once that clicked, a whole category of "why is this null" stopped being mysterious.

🔗 GitHub link in the comments.

@HiltWorker or a hand-written factory — which do you use? 👇

#Android #AndroidDevelopment #Kotlin #WorkManager #Hilt #DependencyInjection #JetpackCompose #OpenSource #MobileDevelopment #LearningInPublic`,
});
