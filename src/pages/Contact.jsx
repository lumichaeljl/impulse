import { Link } from 'react-router-dom';
import ContactForm from '../components/ContactForm';
import PageHeader from '../components/PageHeader';
import locations from '../data/locations.json';

export default function Contact() {
  return (
    <main>
      <PageHeader title="Contact us">Get in touch to book your first lesson</PageHeader>

      <div className="max-w-6xl mx-auto px-5 py-16 grid gap-12 md:grid-cols-[3fr_2fr]">
        <div className="rounded-2xl bg-surface p-6 shadow-sm md:p-8">
          <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
          <ContactForm />
        </div>

        <div>
          <h2 className="text-2xl font-bold">Prefer to call?</h2>
          <p className="mt-3"><a href="tel:+16262362902" className="text-xl font-semibold hover:underline">+1 626 236-2902</a></p>
          <p className="mt-1"><a href="mailto:hitallc20@gmail.com" className="text-gray-600 hover:underline">hitallc20@gmail.com</a></p>

          <h2 className="mt-10 text-2xl font-bold">Locations</h2>
          <ul className="mt-3 mb-8 divide-y divide-border">
            {locations.map((location) => (
              <li key={location.name} className="py-3">
                <strong>{location.name}</strong>
                <span className="block text-gray-600">{location.address}</span>
              </li>
            ))}
          </ul>
          <Link to="/schedule" className="btn-dark">View schedule</Link>
        </div>
      </div>
    </main>
  );
}
