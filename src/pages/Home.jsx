import { Link } from 'react-router';
import { ArrowRight, Globe, Building2, TrendingUp } from 'lucide-react';
import { AuroraHero } from '../components/vengeance/AuroraHero';
import { TextAnimation } from '../components/vengeance/TextAnimation';
import { FaqAccordion } from '../components/vengeance/FaqAccordion';

export default function Home() {
  const stats = [
    { label: 'Properties listed', value: '8+', hint: 'Live and upcoming listings' },
    { label: 'Min investment', value: '₹5,000', hint: 'Fractional units from one rupee' },
    { label: 'Expected yield', value: 'Up to 12% p.a.', hint: 'Projected rental yield' },
  ];

  const features = [
    { title: 'Fractional ownership', body: 'Buy units of a property, not the whole asset.', icon: Building2 },
    { title: 'Broker-listed', body: 'Brokers submit properties; admins approve before going live.', icon: Globe },
    { title: 'Transparent payouts', body: 'Every money movement is recorded in an append-only ledger.', icon: TrendingUp },
  ];

  return (
    <div className="space-y-16">
      <AuroraHero title="Own a piece of real estate — fractionally." />
      <section className="pt-10 sm:pt-16">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl font-bold text-navy tracking-tight leading-tight mb-6">
            Own a piece of real estate — <span className="text-emerald-600">fractionally.</span>
          </h1>
          <p className="text-lg text-text-secondary/90 mb-8 leading-relaxed">
            PropShare lets investors buy units of listed properties. Brokers bring listings, admins approve
            them, and every rupee moves through a tamper-proof ledger — simulated money, real mechanics.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link to="/marketplace" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-white font-semibold bg-emerald-600 hover:bg-emerald-700">
              Browse properties <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/register" className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-navy font-semibold border border-gray-200 bg-white hover:bg-gray-50">
              Join as investor or broker
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 bg-surface border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-navy mb-10">
            <TextAnimation>How it works</TextAnimation>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="rounded-xl p-6 border border-gray-100">
                <span className="rounded-lg bg-emerald-50 p-2 text-emerald-600 mb-4 flex-shrink-0">
                  <f.icon className="h-5 w-5" />
                </span>
                <h3 className="text-base font-semibold text-navy mb-2">{f.title}</h3>
                <p className="text-sm text-text-secondary/90 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold text-navy mb-8">Snapshot</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl p-5 border border-gray-100 bg-white">
                <p className="text-xs font-medium uppercase tracking-wide text-text-secondary">{s.label}</p>
                <p className="mt-1 text-2xl font-bold text-navy">{s.value}</p>
                <p className="mt-0.5 text-xs text-text-secondary">{s.hint}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <FaqAccordion title="Frequently asked questions" />
      </section>
    </div>
  );
}
