export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <div className="inline-block bg-[#58a6ff]/10 border border-[#58a6ff]/30 text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Developer Tool
        </div>
        <h1 className="text-4xl sm:text-6xl font-extrabold text-white leading-tight mb-6">
          Type Faster.<br />
          <span className="text-[#58a6ff]">Level Up.</span> Ship More.
        </h1>
        <p className="text-lg sm:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Practice typing with real novels, open-source code, and technical docs.
          Earn XP, unlock achievements, and climb leaderboards — RPG-style.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-10 py-4 rounded-xl transition-colors duration-200 shadow-lg shadow-[#58a6ff]/20"
        >
          Start for $9/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No credit card required to try.</p>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-3 gap-6 border border-[#30363d] rounded-2xl p-8 bg-[#161b22]">
          {[
            { label: 'Avg WPM Gain', value: '+34%' },
            { label: 'Content Sources', value: '500+' },
            { label: 'Achievements', value: '120+' },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-3xl font-extrabold text-[#58a6ff]">{s.value}</div>
              <div className="text-sm text-[#8b949e] mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Feature pills */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {['Real-time WPM & Accuracy', 'RPG Leveling System', 'Code Repo Challenges', 'Novel Excerpts', 'Tech Doc Drills', 'Global Leaderboard'].map((f) => (
            <span key={f} className="bg-[#161b22] border border-[#30363d] text-[#c9d1d9] text-sm px-4 py-2 rounded-full">{f}</span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff]/40 rounded-2xl p-8 bg-[#161b22] text-center shadow-xl shadow-[#58a6ff]/5">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-extrabold text-white mb-1">$9<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-8">Everything you need to master typing</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited typing sessions',
              'All content libraries (novels, code, docs)',
              'Real-time WPM & accuracy tracking',
              'RPG XP & leveling system',
              'Achievements & badges',
              'Global & friend leaderboards',
              'Progress analytics dashboard',
              'Priority support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-xl transition-colors duration-200"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'What kind of content can I practice with?',
              a: 'TypeQuest includes excerpts from classic and modern novels, popular open-source repositories (React, Linux, Python), and technical documentation like MDN and official language docs. New content is added weekly.',
            },
            {
              q: 'How does the RPG leveling system work?',
              a: 'Every typing session earns you XP based on your WPM, accuracy, and content difficulty. Accumulate XP to level up your character, unlock new content tiers, and earn achievement badges displayed on your profile.',
            },
            {
              q: 'Can I cancel my subscription anytime?',
              a: 'Yes — cancel anytime from your account dashboard with one click. You keep access until the end of your billing period with no questions asked.',
            },
          ].map((faq) => (
            <div key={faq.q} className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
              <div className="font-semibold text-white mb-2">{faq.q}</div>
              <div className="text-sm text-[#8b949e] leading-relaxed">{faq.a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} TypeQuest. All rights reserved.
      </footer>
    </main>
  )
}
