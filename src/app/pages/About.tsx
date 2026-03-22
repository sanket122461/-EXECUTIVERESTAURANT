import { Award, Heart, Users, Clock } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function About() {
  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Authentic Recipes",
      description: "Traditional recipes passed down through generations, preserving the rich culinary heritage of India.",
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Quality Ingredients",
      description: "We source the finest ingredients, from aromatic spices to fresh produce, ensuring every dish is exceptional.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Expert Chefs",
      description: "Our master chefs bring decades of experience and passion to create unforgettable dining experiences.",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: "25+ Years",
      description: "Over a quarter century of serving the community with excellence and dedication to our craft.",
    },
  ];

  const timeline = [
    {
      year: "1999",
      title: "The Beginning",
      description: "Guru Palace opens its doors, bringing authentic Indian flavors to the neighborhood.",
    },
    {
      year: "2005",
      title: "Recognition",
      description: "Awarded 'Best Indian Restaurant' by local food critics and beloved by the community.",
    },
    {
      year: "2012",
      title: "Expansion",
      description: "Expanded our dining space to accommodate more guests while maintaining intimate ambiance.",
    },
    {
      year: "2018",
      title: "Innovation",
      description: "Introduced new menu items while staying true to traditional cooking methods.",
    },
    {
      year: "2026",
      title: "Today",
      description: "Continuing our legacy of excellence with the same passion that started it all.",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[500px] overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1576048177169-f0622a66adbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRpYW4lMjByZXN0YXVyYW50JTIwYW1iaWFuY2V8ZW58MXx8fHwxNzc0MTg0NTM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Restaurant ambiance"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white max-w-3xl px-4">
            <h1 className="text-5xl md:text-6xl mb-6">Our Story</h1>
            <p className="text-xl md:text-2xl text-neutral-200">
              A journey of passion, tradition, and exceptional Indian cuisine
            </p>
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl mb-8">Our Mission</h2>
          <p className="text-xl text-neutral-700 leading-relaxed mb-6">
            At Guru Palace, we believe in preserving the authentic flavors and cooking
            traditions of India while creating a warm, welcoming atmosphere where every
            guest feels like family.
          </p>
          <p className="text-lg text-neutral-600 leading-relaxed">
            Our commitment is to provide not just a meal, but an experience that
            transports you to the vibrant streets and royal palaces of India, one dish
            at a time.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">What Defines Us</h2>
            <p className="text-xl text-neutral-600">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 text-amber-600 rounded-full mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl mb-3">{value.title}</h3>
                <p className="text-neutral-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Chef Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1592498546551-222538011a27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVmJTIwY29va2luZyUyMGtpdGNoZW58ZW58MXx8fHwxNzc0MTExMjA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Chef cooking"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl mb-6">Meet Our Master Chef</h2>
              <h3 className="text-2xl text-amber-600 mb-4">Chef Rajesh Kumar</h3>
              <p className="text-lg text-neutral-700 mb-6 leading-relaxed">
                With over 30 years of culinary expertise, Chef Rajesh brings authentic
                Indian flavors to every dish. Trained in the traditional kitchens of
                Delhi and Mumbai, he has mastered the art of blending spices and
                creating dishes that honor India's rich culinary heritage.
              </p>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                "For me, cooking is not just about feeding people—it's about sharing
                stories, preserving traditions, and creating moments of joy. Every
                dish we serve carries the soul of India, crafted with love and
                dedication."
              </p>
              <div className="flex items-center gap-4 text-sm text-neutral-600">
                <div className="flex items-center">
                  <Award className="w-5 h-5 mr-2 text-amber-600" />
                  <span>Award-Winning Chef</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-amber-600" />
                  <span>30+ Years Experience</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Our Journey</h2>
            <p className="text-xl text-neutral-600">
              Milestones that shaped Guru Palace
            </p>
          </div>

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <div
                key={index}
                className="flex flex-col md:flex-row gap-6 items-start"
              >
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 bg-amber-600 text-white rounded-full flex items-center justify-center">
                    <span className="text-xl">{item.year}</span>
                  </div>
                </div>
                <div className="flex-1 bg-white p-8 rounded-2xl shadow-sm">
                  <h3 className="text-2xl mb-3">{item.title}</h3>
                  <p className="text-neutral-600 text-lg">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-amber-600 to-amber-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl mb-6">
            Be Part of Our Story
          </h2>
          <p className="text-xl mb-8 text-amber-100">
            Visit us and experience the warmth, flavors, and hospitality that have
            made Guru Palace a beloved dining destination for over 25 years.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/reservations"
              className="inline-block px-8 py-4 bg-white hover:bg-neutral-100 text-amber-700 rounded-lg transition-colors"
            >
              Make a Reservation
            </a>
            <a
              href="/menu"
              className="inline-block px-8 py-4 bg-amber-800 hover:bg-amber-900 text-white rounded-lg transition-colors"
            >
              View Our Menu
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
