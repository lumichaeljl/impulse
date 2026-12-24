const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const levelStyles = {
  Beginner: 'bg-ball',
  Rallying: 'bg-accent',
  Advanced: 'bg-navy text-white',
};

export default function ScheduleTable({ schedule }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-surface shadow-sm md:grid md:grid-cols-7">
      {daysOfWeek.map((day) => {
        const sessions = schedule.filter((s) => s.day === day);
        return (
          <div key={day} className="flex items-center gap-4 border-b border-border p-4 last:border-0 md:block md:min-h-48 md:border-b-0 md:border-r md:p-3">
            <h2 className="w-28 font-bold md:mb-4 md:w-auto md:text-sm">{day}</h2>
            <div className="flex flex-wrap gap-2 md:flex-col">
              {sessions.length === 0 && <p className="text-sm text-gray-500">No class</p>}
              {sessions.map((s) => (
                <p key={s.class} className={`rounded-lg px-3 py-2 text-sm font-semibold ${levelStyles[s.class] ?? 'bg-muted'}`}>
                  {s.class}
                </p>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
