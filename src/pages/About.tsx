import { Target, Eye, Award, User } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About Kisan Hitech Polyhouse
          </h1>
          <div className="w-24 h-1 bg-green-600 mx-auto"></div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Story</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Kisan Hitech Polyhouse is a leading agriculture technology business based in Jaipur Rural, Rajasthan.
            We specialize in providing advanced farming infrastructure that transforms traditional farming practices
            into modern, efficient, and sustainable operations.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Our comprehensive solutions include state-of-the-art polyhouse systems, greenhouse farming structures,
            and net house setups. These installations help farmers increase crop productivity significantly while
            protecting their valuable crops from harsh weather conditions, pests, and diseases.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            With a commitment to quality and innovation, we work closely with farmers to understand their unique
            needs and deliver customized solutions that drive real results.
          </p>
        </div>

        <div className="bg-green-600 rounded-lg shadow-lg p-8 md:p-12 mb-12 text-white">
          <div className="flex items-center mb-4">
            <User className="h-8 w-8 mr-3" />
            <h2 className="text-3xl font-bold">Meet Our Owner</h2>
          </div>
          <h3 className="text-2xl font-semibold mb-4">Ravi Jandu</h3>
          <p className="text-lg text-green-50 leading-relaxed">
            Under the leadership of Ravi Jandu, Kisan Hitech Polyhouse has established itself as a trusted
            partner for farmers across Rajasthan. With deep agricultural knowledge and a passion for innovation,
            Ravi ensures that every project meets the highest standards of quality and delivers exceptional value
            to our clients.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-6">
              <div className="bg-green-100 p-4 rounded-full mr-4">
                <Target className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Our Mission</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              To support farmers with modern agricultural infrastructure and improve productivity through
              innovative greenhouse and polyhouse technologies. We aim to make advanced farming accessible
              to farmers of all scales.
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="flex items-center mb-6">
              <div className="bg-green-100 p-4 rounded-full mr-4">
                <Eye className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800">Our Vision</h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              To promote sustainable and protected farming using advanced greenhouse technologies across India.
              We envision a future where every farmer has access to climate-controlled farming solutions that
              ensure consistent yields regardless of weather conditions.
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg shadow-lg p-8 md:p-12">
          <div className="flex items-center justify-center mb-6">
            <Award className="h-12 w-12 text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-4">
            Certified & Reliable
          </h2>
          <p className="text-lg text-gray-700 text-center leading-relaxed max-w-3xl mx-auto">
            Kisan Hitech Polyhouse is a certified and reliable farming infrastructure provider. Our quality
            certification for greenhouse, polyhouse, and net house systems demonstrates our commitment to
            excellence. We use premium materials and follow industry best practices to ensure every installation
            stands the test of time and delivers superior performance.
          </p>
        </div>
      </div>
    </div>
  );
}
