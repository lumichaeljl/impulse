import { useState } from 'react';

const money = (n) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;

export default function PlanPicker({ plans }) {
  const [selected, setSelected] = useState(plans[1]);

  const figures = [
    { value: money(selected.price), label: 'a month' },
    { value: selected.classesPerMonth, label: 'classes a month' },
    { value: money(selected.price / selected.classesPerMonth), label: 'per class' },
  ];

  return (
    <div className="rounded-2xl bg-navy p-5 text-white md:p-8">
      <fieldset>
        <legend className="mb-3 font-semibold">How many days a week?</legend>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {plans.map((plan) => (
            <label
              key={plan.daysPerWeek}
              className="relative flex cursor-pointer flex-wrap items-baseline justify-between gap-x-3 rounded-xl border border-white/30 px-4 py-3 transition-colors hover:bg-white/10 has-checked:border-ball has-checked:bg-ball has-checked:text-navy has-focus-visible:outline-3 has-focus-visible:outline-offset-3 has-focus-visible:outline-white"
            >
              <input
                type="radio"
                name="days-per-week"
                className="sr-only"
                checked={plan === selected}
                onChange={() => setSelected(plan)}
              />
              <span className="font-bold">{plan.daysPerWeek} day{plan.daysPerWeek > 1 && 's'}</span>
              <span>${plan.price}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div aria-live="polite" aria-atomic="true" className="mt-8 grid gap-4 md:grid-cols-3 md:gap-8">
        {figures.map(({ value, label }) => (
          <p key={label} className="flex items-baseline justify-between gap-4 border-t border-white/20 pt-4 md:block">
            <span className="block overflow-hidden text-5xl leading-tight font-extrabold font-stretch-expanded lg:text-7xl">
              <span key={value} className="rise block">{value}</span>
            </span>{' '}
            <span className="text-lg text-white/80">{label}</span>
          </p>
        ))}
      </div>
    </div>
  );
}
