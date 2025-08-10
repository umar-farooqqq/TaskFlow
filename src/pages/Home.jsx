import { useState, useEffect } from "react";
import Button from "../components/Button";
import { Card, CardContent } from "../components/Card";
import Footer from "../components/Footer";
import { CheckCircle, Users, Calendar, Star } from "lucide-react";

const Home = () => {
  const [visibleSections, setVisibleSections] = useState(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll("[data-animate]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const isVisible = (sectionId) => visibleSections.has(sectionId);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section
        id="hero"
        data-animate
        className={`min-h-screen flex items-center justify-center bg-gradient-to-br from-[#757F9A] to-[#D7DDE8] px-4 transition-all duration-1000 ${
          isVisible("hero")
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            TaskFlow
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Organize your life, boost your productivity, and achieve your goals
            with the ultimate task management app.
          </p>
          <a
            href="#features"
            className="inline-block bg-blue-600 text-white py-3 px-6 rounded-lg shadow hover:bg-blue-700 transition"
          >
            Get Started Free
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        data-animate
        className={`py-20 px-4 transition-all duration-1000 delay-200 ${
          isVisible("features")
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Why Choose TaskFlow?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-8 hover:shadow-xl transition-shadow hover:-translate-y-2 border-gray-500">
              <CardContent>
                <CheckCircle className="w-16 h-16 text-blue-600 mx-auto mb-6" />
                <h3 className="text-2xl font-semibold mb-4">
                  Smart Organization
                </h3>
                <p className="text-gray-600">
                  Automatically categorize and prioritize your tasks with
                  AI-powered suggestions and smart filters.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center p-8 hover:shadow-xl transition-shadow hover:-translate-y-2 border-gray-500">
              <CardContent>
                <Users className="w-16 h-16 text-blue-600 mx-auto mb-6" />
                <h3 className="text-2xl font-semibold mb-4">
                  Team Collaboration
                </h3>
                <p className="text-gray-600">
                  Work together seamlessly with real-time updates, shared
                  projects, and team communication tools.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center p-8 hover:shadow-xl transition-shadow hover:-translate-y-2 border-gray-500">
              <CardContent>
                <Calendar className="w-16 h-16 text-blue-600 mx-auto mb-6" />
                <h3 className="text-2xl font-semibold mb-4">
                  Smart Scheduling
                </h3>
                <p className="text-gray-600">
                  Never miss a deadline with intelligent reminders, calendar
                  integration, and time-blocking features.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section
        id="reviews"
        data-animate
        className={`py-20 px-4 bg-gray-50 transition-all duration-1000 delay-300 ${
          isVisible("reviews")
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            What Our Users Say
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 border-gray-500">
              <CardContent>
                <div className="flex mb-4">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                </div>
                <p className="text-gray-600 mb-6 ">
                  "TaskFlow completely transformed how I manage my daily tasks.
                  I'm more productive than ever!"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-blue-600 font-semibold">UF</span>
                  </div>
                  <div>
                    <p className="font-semibold">Umar Farooq</p>
                    <p className="text-sm text-gray-500">Marketing Manager</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="p-8 border-gray-500">
              <CardContent>
                <div className="flex mb-4">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                </div>
                <p className="text-gray-600 mb-6">
                  "The team collaboration features are incredible. Our project
                  delivery time improved by 40%!"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-green-600 font-semibold">MQ</span>
                  </div>
                  <div>
                    <p className="font-semibold">Muhammad Qasim</p>
                    <p className="text-sm text-gray-500">Project Lead</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="p-8 border-gray-500">
              <CardContent>
                <div className="flex mb-4">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                </div>
                <p className="text-gray-600 mb-6 ">
                  "Simple, intuitive, and powerful. TaskFlow is exactly what I
                  needed to stay organized."
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-purple-600 font-semibold">NK</span>
                  </div>
                  <div>
                    <p className="font-semibold">Nouman Khan</p>
                    <p className="text-sm text-gray-500">Freelance Designer</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section
        id="pricing"
        data-animate
        className={`py-20 px-4 transition-all duration-1000 delay-400 ${
          isVisible("pricing")
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
            Choose Your Plan
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 hover:shadow-xl transition-shadow hover:scale-95 border-gray-500">
              <CardContent>
                <h3 className="text-2xl font-bold mb-4">Free</h3>
                <div className="text-4xl font-bold mb-6">
                  $0<span className="text-lg text-gray-500">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Up to 10 tasks
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Basic organization
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Mobile app access
                  </li>
                </ul>
                <Button
                  className="w-full bg-transparent hover:bg-gray-300"
                  variant="outline"
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>

            <Card
              className="p-8 border-2 border-blue-500 relative hover:shadow-xl
            hover:scale-105 transition-shadow "
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </span>
              </div>
              <CardContent>
                <h3 className="text-2xl font-bold mb-4">Pro</h3>
                <div className="text-4xl font-bold mb-6">
                  $9<span className="text-lg text-gray-500">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Unlimited tasks
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Smart scheduling
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Calendar integration
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Priority support
                  </li>
                </ul>
                <Button className="w-full">Start Free Trial</Button>
              </CardContent>
            </Card>

            <Card className="p-8 hover:shadow-xl transition-shadow hover:scale-95 border-gray-500">
              <CardContent>
                <h3 className="text-2xl font-bold mb-4">Team</h3>
                <div className="text-4xl font-bold mb-6">
                  $19<span className="text-lg text-gray-500">/month</span>
                </div>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Everything in Pro
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Team collaboration
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Advanced analytics
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    Admin controls
                  </li>
                </ul>
                <Button
                  className="w-full bg-transparent hover:bg-gray-300"
                  variant="outline"
                >
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer isVisible={isVisible} />
    </div>
  );
};

export default Home;
