import { MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-xl font-bold mb-2">Kisan Hitech Polyhouse</h3>
          <div className="flex items-center justify-center space-x-2 text-gray-300">
            <MapPin className="h-4 w-4" />
            <p>Kalwar Road, Lalpura Pachar, Jaipur Rural, Rajasthan - 303706</p>
          </div>
          <p className="text-gray-400 mt-4 text-sm">
            &copy; {new Date().getFullYear()} Kisan Hitech Polyhouse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
