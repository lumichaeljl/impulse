import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import locations from '../data/locations.json';

export default function Home() {
  return (
    <main>
      <Hero />

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5 grid gap-6 md:grid-cols-[1fr_2fr] md:gap-12">
          <h2 className="text-3xl font-bold">Why choose us?</h2>
          <p className="text-xl leading-relaxed text-gray-700">
            At Houston Impulse Tennis Academy, our mission is to develop confident, skilled players by combining expert coaching with a passion for the game. Whether you're picking up a racket for the first time or sharpening your competitive edge, we provide a supportive environment where every player can grow, compete, and thrive.
          </p>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-6xl mx-auto px-5">
          <h2 className="text-3xl font-bold mb-8">Our locations</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {locations.map((location) => (
              <div key={location.name} className="flex flex-col overflow-hidden rounded-2xl bg-surface shadow-sm">
                <iframe
                  src={location.embed}
                  className="h-60 w-full"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map of ${location.name}`}
                ></iframe>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-bold">{location.name}</h3>
                  <p className="mt-1 mb-4 text-gray-600">{location.address}</p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${location.name}, ${location.address}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto font-semibold underline decoration-ball-dark decoration-2 underline-offset-4 hover:decoration-navy"
                  >
                    Get directions
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ball py-16 text-navy">
        <div className="max-w-6xl mx-auto px-5 flex flex-wrap items-center justify-between gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Ready to start?</h2>
            <p className="mt-2 text-lg">Contact us today to book your first lesson.</p>
          </div>
          <Link to="/contact" className="btn-dark">Get in touch</Link>
        </div>
      </section>
    </main>
  );
}
