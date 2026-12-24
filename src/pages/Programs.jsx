import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import PlanPicker from '../components/PlanPicker';
import programsData from '../data/programs.json';

const plural = (n, word) => `${n} ${word}${n > 1 ? 's' : ''}`;

export default function Programs() {
  const { group, private: privateLesson, groupPricing, privatePricing } = programsData;

  return (
    <main>
      <PageHeader title="Our programs">Professional tennis instruction for all skill levels</PageHeader>

      <div className="max-w-6xl mx-auto px-5 py-16">
        <section className="mb-16">
          <h2 className="text-3xl font-bold">Group lessons</h2>
          <p className="mt-2 mb-6 text-gray-600">{group.description}, {groupPricing.duration}</p>
          <PlanPicker plans={groupPricing.plans} />
          <p className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border p-5">
            <span><strong>Drop-in.</strong> Join a single class with no monthly plan.</span>
            <span className="text-2xl font-bold">${groupPricing.dropInPrice}</span>
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold">Private lessons</h2>
          <p className="mt-2 mb-6 text-gray-600">{privateLesson.description}</p>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {privatePricing.rates.map((rate) => (
              <div key={`${rate.students}-${rate.duration}`} className="rounded-2xl bg-surface p-5 shadow-sm">
                <h3 className="text-lg font-bold">{plural(rate.students, 'student')}</h3>
                <p className="text-gray-600">{rate.duration === '1h' ? '1 hour' : '30 minutes'}</p>
                <dl className="mt-6 space-y-2">
                  <div className="flex items-baseline justify-between">
                    <dt className="text-gray-600">Single lesson</dt>
                    <dd className="text-3xl font-bold">${rate.single}</dd>
                  </div>
                  <div className="flex items-baseline justify-between border-t border-border pt-2">
                    <dt className="text-gray-600">Paid monthly</dt>
                    <dd className="text-xl font-bold">${rate.monthly}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
          <p className="mt-4 text-gray-600">All private prices are per lesson. Trial lessons follow the single lesson rate.</p>
        </section>

        <section className="flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-navy p-8 text-white">
          <div>
            <h2 className="text-2xl font-bold">Payment information</h2>
            <p className="mt-2 text-white/80">
              Payment is collected at the start of each session. Please bring payment to your first lesson.
            </p>
          </div>
          <Link to="/contact" className="btn-ball">Book a lesson</Link>
        </section>
      </div>
    </main>
  );
}
