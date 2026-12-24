import PageHeader from '../components/PageHeader';
import PhotoPlaceholder from '../components/PhotoPlaceholder';
import coachesData from '../data/coaches.json';

export default function Coaches() {
  const { headCoach, assistantCoaches } = coachesData;

  return (
    <main>
      <PageHeader title="Our coaches">Meet the team dedicated to your success</PageHeader>

      <div className="max-w-6xl mx-auto px-5 py-16">

        {/* Head Coach */}
        <section className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              {headCoach.photo ? (
                <img src={headCoach.photo} alt={headCoach.name} className="w-full h-80 md:h-96 object-cover rounded-2xl" />
              ) : (
                <PhotoPlaceholder name={headCoach.name} />
              )}
            </div>
            <div>
              <h2 className="text-3xl font-bold">{headCoach.name}</h2>
              <p className="mt-1 mb-4 font-semibold text-primary">Head coach</p>
              <p className="text-lg leading-relaxed text-gray-700 mb-4">{headCoach.bio}</p>
              {headCoach.certifications?.length > 0 && (
                <div>
                  <h3 className="font-bold text-navy mb-2">Certifications</h3>
                  <ul className="list-disc list-inside text-gray-600">
                    {headCoach.certifications.map((cert, index) => (
                      <li key={index}>{cert}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Assistant Coaches */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Assistant coaches</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assistantCoaches.map((coach, index) => (
              <div key={index} className="overflow-hidden rounded-2xl bg-surface shadow-sm">
                {coach.photo ? (
                  <img src={coach.photo} alt={coach.name} loading="lazy" className="w-full aspect-[4/3] object-cover" />
                ) : (
                  <PhotoPlaceholder name={coach.name} />
                )}
                <div className="p-5">
                  <h3 className="text-xl font-bold mb-2">{coach.name}</h3>
                  <p className="text-gray-600">{coach.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
