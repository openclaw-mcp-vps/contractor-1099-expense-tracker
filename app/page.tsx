export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For 1099 Contractors
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Overpaying Taxes.<br />
          <span className="text-[#58a6ff]">Track Every Deduction.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Automatically categorize business expenses, log mileage, and generate IRS-ready reports — built for freelancers, gig workers, and independent contractors.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start Tracking — $11/mo
        </a>
        <p className="text-sm text-[#8b949e] mt-3">Cancel anytime. No hidden fees.</p>

        <div className="grid grid-cols-3 gap-6 mt-14 text-center">
          {[
            ['Auto-Categorize', 'Expenses sorted by IRS schedule C categories instantly'],
            ['Mileage Log', 'GPS-ready mileage tracking at the standard IRS rate'],
            ['PDF Reports', 'One-click tax-ready reports for your accountant']
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="font-semibold text-white mb-2">{title}</p>
              <p className="text-sm text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-sm mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$11</p>
          <p className="text-[#8b949e] mb-6">/month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited expense entries',
              'Mileage tracking & log',
              'Receipt photo uploads',
              'PDF & CSV tax reports',
              'Schedule C categories',
              'Priority email support'
            ].map(item => (
              <li key={item} className="flex items-center gap-3 text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            [
              'Who is this for?',
              'Any 1099 independent contractor, freelancer, rideshare driver, delivery worker, or gig worker who needs to track deductible business expenses for tax season.'
            ],
            [
              'What expense categories are supported?',
              'All IRS Schedule C categories including home office, vehicle/mileage, supplies, software, professional services, meals, travel, and more.'
            ],
            [
              'Can I cancel anytime?',
              'Yes. Cancel your subscription at any time with no penalties. You keep access until the end of your billing period.'
            ]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-[#8b949e] text-sm">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm border-t border-[#30363d] pt-8">
        <p>&copy; {new Date().getFullYear()} 1099 Expense Tracker. All rights reserved.</p>
      </footer>
    </main>
  )
}
