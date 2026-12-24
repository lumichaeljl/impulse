import PageHeader from '../components/PageHeader';
import ScheduleTable from '../components/ScheduleTable';
import scheduleData from '../data/schedule.json';

export default function Schedule() {
  return (
    <main>
      <PageHeader title="Group lessons">Weekly recurring schedule</PageHeader>

      <div className="max-w-6xl mx-auto px-5 py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <dl className="flex flex-wrap gap-x-10 gap-y-4">
            <div>
              <dt className="text-gray-600">Winter</dt>
              <dd className="text-xl font-bold">{scheduleData.winter[0].time}</dd>
            </div>
            <div>
              <dt className="text-gray-600">Summer</dt>
              <dd className="text-xl font-bold">{scheduleData.summer[0].time}</dd>
            </div>
          </dl>
          <p className="rounded-2xl border border-border bg-surface px-5 py-3">
            <strong>Temporary:</strong> Tays in the morning, Fulshear in the afternoon
          </p>
        </div>

        <ScheduleTable schedule={scheduleData.winter} />
      </div>
    </main>
  );
}
