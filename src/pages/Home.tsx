import { Link } from 'react-router-dom';
import { Home as HomeIcon, Warehouse, Building2, Award, Droplets } from 'lucide-react';

export default function Home() {
  const services = [
    {
      icon: <HomeIcon className="h-12 w-12 text-green-600" />,
      title: 'Polyhouse Installation',
      description: 'Complete polyhouse setup with advanced climate control systems for optimal crop growth and protection.'
    },
    {
      icon: <Warehouse className="h-12 w-12 text-green-600" />,
      title: 'Greenhouse Farming Solutions',
      description: 'Modern greenhouse structures designed to maximize productivity and extend growing seasons.'
    },
    {
      icon: <Building2 className="h-12 w-12 text-green-600" />,
      title: 'Net House Structures',
      description: 'Durable net house installations that protect crops from pests while ensuring proper ventilation.'
    },
    {
      icon: <Droplets className="h-12 w-12 text-green-600" />,
      title: 'Micro Drip Irrigation',
      description: 'End to end micro drip irrigation systems for efficient water management and precise nutrient delivery to maximize crop yields.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <section className="relative bg-gradient-to-br from-green-600 to-green-800 text-white pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Modern Farming Solutions with Polyhouse Technology
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-green-50 max-w-3xl mx-auto">
              Helping farmers increase crop yield using advanced greenhouse and polyhouse systems.
              Protect your crops from harsh weather and maximize productivity year-round.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-white text-green-600 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-green-50 transition-all transform hover:scale-105 shadow-lg"
            >
              Contact Us for Your Farm Setup
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 mt-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Our Services
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2 duration-300 flex flex-col h-full"
              >
                <div className="flex justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 text-center">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-center leading-relaxed flex-grow line-clamp-4">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Our Installations
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="relative h-72 overflow-hidden">
                <video
                  src="/images/WhatsApp Video 2026-03-13 at 08.45.28.mp4"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  autoPlay
                  muted
                  loop
                />
                <div className="bg-gradient-to-t from-gray-900 to-transparent p-6 absolute bottom-0 w-full h-24 flex items-end">
                  <p className="text-white font-semibold">Modern Polyhouse Setup</p>
                </div>
              </div>
            </div>

            <div className="group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="relative h-72 overflow-hidden">
                <video
                  src="/images/WhatsApp Video 2026-03-13 at 08.45.41.mp4"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  autoPlay
                  muted
                  loop
                />
                <div className="bg-gradient-to-t from-gray-900 to-transparent p-6 absolute bottom-0 w-full h-24 flex items-end">
                  <p className="text-white font-semibold">Advanced Greenhouse</p>
                </div>
              </div>
            </div>

            <div className="group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="relative h-72 overflow-hidden">
                <video
                  src="/images/WhatsApp Video 2026-03-13 at 09.07.42.mp4"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  autoPlay
                  muted
                  loop
                />
                <div className="bg-gradient-to-t from-gray-900 to-transparent p-6 absolute bottom-0 w-full h-24 flex items-end">
                  <p className="text-white font-semibold">Net House Protection</p>
                </div>
              </div>
            </div>

            <div className="group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="relative h-72 overflow-hidden">
                <img
                  src="/images/WhatsApp_Image_2026-03-13_at_08.44.34_(3).jpeg"
                  alt="Irrigation System"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="bg-gradient-to-t from-gray-900 to-transparent p-6 absolute bottom-0 w-full h-24 flex items-end">
                  <p className="text-white font-semibold">Drip Irrigation</p>
                </div>
              </div>
            </div>

            <div className="group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="relative h-72 overflow-hidden">
                <img
                  src="/images/WhatsApp_Image_2026-03-13_at_08.45.41.jpeg"
                  alt="Micro Drip System"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="bg-gradient-to-t from-gray-900 to-transparent p-6 absolute bottom-0 w-full h-24 flex items-end">
                  <p className="text-white font-semibold">Micro Drip Setup</p>
                </div>
              </div>
            </div>

            <div className="group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300">
              <div className="relative h-72 overflow-hidden">
                <img
                  src="/images/WhatsApp Image 2026-03-13 at 09.07.42.jpeg"
                  alt="Additional Installation"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="bg-gradient-to-t from-gray-900 to-transparent p-6 absolute bottom-0 w-full h-24 flex items-end">
                  <p className="text-white font-semibold">Installation Detail</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-green-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Award className="h-16 w-16 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Certified Quality Infrastructure
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            We hold quality certification for farming infrastructure including greenhouse,
            polyhouse, and net house systems. Our installations meet the highest standards
            of durability and performance, ensuring your investment delivers long-term results.
          </p>
          <a
            href="/images/final- kisan hitech (QMS).pdf"
            download
            className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg"
          >
            Download Certification PDF
          </a>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-br from-green-600 to-green-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Farm?
          </h2>
          <p className="text-xl mb-8 text-green-50">
            Get in touch with us today to discuss your polyhouse project
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-green-600 px-8 py-3 rounded-lg font-semibold text-lg hover:bg-green-50 transition-all transform hover:scale-105 shadow-lg"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
