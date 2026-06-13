export default function DashboardPage() {
  return (
    <div className="w-full px-6 pt-12 md:pt-16 pb-12 transition-colors duration-300">
      <div className="max-w-2xl space-y-6">
        <header>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#5c7a00] dark:text-[#a3e635]">
            Dashboard
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Welcome back
          </h1>
          <p className="mt-2 text-gray-600 dark:text-zinc-400">
            Your latest activity, goals, and progress are ready here.
          </p>
        </header>

        <section className="grid gap-4 sm:grid-cols-2">
          <article className="rounded-[2rem] border border-gray-100 dark:border-zinc-800 bg-[var(--surface)] p-5 shadow-sm">
            <p className="text-sm font-semibold text-gray-500 dark:text-zinc-400">
              Weekly distance
            </p>
            <p className="mt-3 text-3xl font-extrabold text-gray-900 dark:text-white">
              42.8 km
            </p>
          </article>
          <article className="rounded-[2rem] border border-gray-100 dark:border-zinc-800 bg-[var(--surface)] p-5 shadow-sm">
            <p className="text-sm font-semibold text-gray-500 dark:text-zinc-400">
              Current streak
            </p>
            <p className="mt-3 text-3xl font-extrabold text-gray-900 dark:text-white">
              6 days
            </p>
          </article>
        </section>
      </div>
    </div>
  );
}
