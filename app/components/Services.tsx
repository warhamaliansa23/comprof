const services = [
  {
    icon: "💻",
    title: "Software Development",
    description:
      "Custom web and mobile applications built with modern technologies, designed to scale with your business needs.",
    features: ["Web Applications", "Mobile Apps", "API Development", "Cloud Integration"],
  },
  {
    icon: "🎨",
    title: "UI/UX Design",
    description:
      "Human-centered design that creates intuitive, beautiful experiences users love — from wireframe to final product.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
  },
  {
    icon: "📊",
    title: "Data Analytics",
    description:
      "Turn raw data into actionable insights with our advanced analytics, dashboards, and business intelligence solutions.",
    features: ["Data Visualization", "Business Intelligence", "ML Models", "Reporting"],
  },
  {
    icon: "☁️",
    title: "Cloud Solutions",
    description:
      "Migrate, optimize, and manage your infrastructure on AWS, GCP, or Azure with our certified cloud experts.",
    features: ["Cloud Migration", "DevOps & CI/CD", "Infrastructure as Code", "Cost Optimization"],
  },
  {
    icon: "🔒",
    title: "Cybersecurity",
    description:
      "Protect your business with comprehensive security audits, penetration testing, and continuous monitoring.",
    features: ["Security Audits", "Pen Testing", "Compliance", "Incident Response"],
  },
  {
    icon: "🤖",
    title: "AI & Automation",
    description:
      "Leverage artificial intelligence and process automation to eliminate bottlenecks and accelerate growth.",
    features: ["AI Integration", "Process Automation", "Chatbots", "Predictive Analytics"],
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">What We Offer</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-gray-900">Our Services</h2>
          <p className="mt-5 text-lg text-gray-500 leading-relaxed">
            From strategy to execution, we offer a comprehensive suite of technology services
            to help your business grow and thrive.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-white rounded-3xl p-8 border border-gray-100 hover:border-blue-200 hover:shadow-xl transition-all duration-300"
            >
              <span className="text-5xl mb-5 block">{service.icon}</span>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">{service.description}</p>

              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-4 h-4 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-6 pt-6 border-t border-gray-100">
                <a
                  href="#contact"
                  className="text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  Learn more
                  <span>→</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 text-white">
          <h3 className="text-3xl font-bold mb-4">Not sure which service you need?</h3>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            Our team will work with you to understand your goals and recommend the best approach for your business.
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-white text-blue-600 font-semibold rounded-full hover:bg-blue-50 transition-colors"
          >
            Book a Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
