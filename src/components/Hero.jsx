import { Link } from 'react-router-dom';
import CourtRally from './CourtRally';
import programsData from '../data/programs.json';

export default function Hero() {
  const { groupPricing, privatePricing } = programsData;
  const [hour, , , halfHour] = privatePricing.rates;

  const offers = [
    {
      title: 'Group lessons',
      text: `From $${groupPricing.plans[0].price} a month, or $${groupPricing.dropInPrice} for a single class. No experience needed to get started.`,
    },
    {
      title: 'Private lessons',
      text: `One-on-one focused training. $${hour.single} for an hour or $${halfHour.single} for half an hour.`,
    },
    {
      title: 'For every player',
      text: 'Kids, teens, and adults welcome, from first racket to competitive play.',
    },
  ];

  return (
    <>
      <section className="bg-navy text-white">
        <div className="max-w-6xl mx-auto px-5 py-12 grid items-center gap-10 md:py-20 lg:grid-cols-[auto_1fr]">
          <div>
            <h1 className="font-extrabold">
              <span className="block overflow-hidden text-[2.6rem] leading-none uppercase md:text-7xl">
                <span className="rise block">Build your</span>
              </span>{' '}
              <span className="block overflow-hidden text-8xl leading-[1.05] uppercase text-ball md:text-[11rem]">
                <span className="rise block font-semibold italic [animation-delay:150ms] [font-family:var(--font-serif)]">Game.</span>
              </span>{' '}
              <span className="mt-3 block overflow-hidden text-2xl leading-tight font-bold md:text-4xl">
                <span className="rise block [animation-delay:400ms]">Build your confidence.</span>
              </span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-white/80">
              Houston Impulse Tennis Academy teaches small groups and private lessons in Fulshear, Katy, and Richmond.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-ball">Get started</Link>
              <Link to="/programs" className="btn border border-white/40 hover:bg-white/10">View programs</Link>
            </div>
          </div>
          <CourtRally className="w-full max-w-xl" />
        </div>
      </section>

      <section className="bg-surface">
        <div className="max-w-6xl mx-auto px-5 py-12 grid gap-8 md:grid-cols-3">
          {offers.map((offer) => (
            <div key={offer.title} className="border-t-4 border-ball pt-4">
              <h2 className="text-xl font-bold">{offer.title}</h2>
              <p className="mt-2 text-gray-600">{offer.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
