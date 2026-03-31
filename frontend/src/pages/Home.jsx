import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Clock, Shield, Wrench, CheckCircle, Star, ArrowRight } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'Same-Day Repair',
      description: '90% repairs completed within 3 hours at your doorstep'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: '120-Day Warranty',
      description: 'Every repair backed by our solid warranty guarantee'
    },
    {
      icon: <Wrench className="w-8 h-8" />,
      title: 'Expert Technicians',
      description: 'Factory-trained & certified TV repair specialists'
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: 'Transparent Pricing',
      description: 'Free diagnosis. No hidden charges. Ever.'
    }
  ];

  const services = [
    {
      title: 'LED TV Repair',
      description: 'Backlight, panel, power supply & motherboard repairs',
      image: 'https://customer-assets.emergentagent.com/job_tv-repair-pro-2/artifacts/jbq6lskk_1000036486.jpg'
    },
    {
      title: 'LCD TV Repair',
      description: 'Screen flicker, color distortion & power issues',
      image: 'https://customer-assets.emergentagent.com/job_tv-repair-pro-2/artifacts/pzxlqaco_1000035856.png'
    },
    {
      title: 'Smart TV Support',
      description: 'Software updates, Wi-Fi issues & app installations',
      image: 'https://customer-assets.emergentagent.com/job_tv-repair-pro-2/artifacts/03lscane_1000035845.png'
    },
    {
      title: 'TV Installation',
      description: 'Professional wall mounting & setup services',
      image: 'https://customer-assets.emergentagent.com/job_tv-repair-pro-2/artifacts/vfd2k92s_1000035871.png'
    }
  ];

  const stats = [
    { number: '30+', label: 'Years Experience' },
    { number: '10,000+', label: 'TVs Repaired' },
    { number: '95%', label: 'Customer Satisfaction' },
    { number: '3 Hours', label: 'Average Fix Time' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-50 to-violet-50 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                Trusted Since 1996 ⭐
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Kanpur's #1 TV Repair Experts
              </h1>
              <p className="text-lg md:text-xl text-gray-700 mb-8">
                LED • LCD • Smart TV • OLED Repairs at Your Doorstep. Same-day service across Kanpur. 30+ years of trusted excellence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:9565711092"
                  className="inline-flex items-center justify-center px-8 py-4 bg-purple-600 text-white text-lg font-semibold rounded-xl hover:bg-purple-700 transition-all shadow-lg hover:shadow-xl"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Call: 9565711092
                </a>
                <a
                  href="https://wa.me/919565711092"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-green-600 text-white text-lg font-semibold rounded-xl hover:bg-green-700 transition-all shadow-lg hover:shadow-xl"
                >
                  WhatsApp Us
                </a>
              </div>
              <div className="mt-6 flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  Free Diagnosis
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                  No Hidden Charges
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://customer-assets.emergentagent.com/job_tv-repair-pro-2/artifacts/l7qtmycz_1000035874.png"
                alt="Expert TV Repair Service"
                className="rounded-2xl shadow-2xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Garg Electronics?
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Three decades of expertise, thousands of happy customers
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="text-purple-600 mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Expert Services
            </h2>
            <p className="text-lg text-gray-600">
              Complete TV repair solutions for all modern televisions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center px-8 py-3 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors"
            >
              View All Services
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Banner */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-violet-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                TV Repairs Starting at Just ₹299
              </h2>
              <p className="text-xl mb-6">
                Affordable, transparent pricing. No hidden charges. Free diagnosis if repaired.
              </p>
              <a
                href="tel:9565711092"
                className="inline-flex items-center px-8 py-4 bg-white text-purple-600 font-bold rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
              >
                <Phone className="w-5 h-5 mr-2" />
                Book Service Now
              </a>
            </div>
            <div className="relative">
              <img
                src="https://customer-assets.emergentagent.com/job_tv-repair-pro-2/artifacts/65y3cp24_1000035816.png"
                alt="TV Fixes Starts at ₹299"
                className="rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              We Repair All Major Brands
            </h2>
          </div>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <img
              src="https://customer-assets.emergentagent.com/job_tv-repair-pro-2/artifacts/wh6hhqav_1000035872.png"
              alt="We Repair All Major Brands"
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Need TV Repair? We're Just a Call Away!
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Same-day doorstep service across all Kanpur. Expert technicians. 120-day warranty.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:9565711092"
              className="inline-flex items-center justify-center px-8 py-4 bg-purple-600 text-white text-lg font-semibold rounded-xl hover:bg-purple-700 transition-colors shadow-lg"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call: 9565711092
            </a>
            <a
              href="tel:6387857396"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 text-lg font-semibold rounded-xl hover:bg-gray-100 transition-colors shadow-lg"
            >
              <Phone className="w-5 h-5 mr-2" />
              Call: 6387857396
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
