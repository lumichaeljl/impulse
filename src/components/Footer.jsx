import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-navy text-white py-12 mt-auto">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Houston Impulse Tennis</h3>
            <p className="text-white/75">Professional tennis instruction. Small group and private lessons designed to build real technique and a love for tennis.</p>
          </div>

          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/programs" className="text-white/75 hover:text-ball">Programs</Link></li>
              <li><Link to="/schedule" className="text-white/75 hover:text-ball">Schedule</Link></li>
              <li><Link to="/coaches" className="text-white/75 hover:text-ball">Coaches</Link></li>
              <li><Link to="/policies" className="text-white/75 hover:text-ball">Policies</Link></li>
              <li><Link to="/contact" className="text-white/75 hover:text-ball">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li><a href="mailto:hitallc20@gmail.com" className="text-white/75 hover:text-ball">hitallc20@gmail.com</a></li>
              <li><a href="tel:+16262362902" className="text-white/75 hover:text-ball">+1 626 236-2902</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/15 mt-8 pt-8 text-center text-white/60">
          <p>&copy; {new Date().getFullYear()} Houston Impulse Tennis Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}