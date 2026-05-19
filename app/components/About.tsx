const values = [
  {
    icon: "💡",
    title: "Innovation",
    description: "We constantly push boundaries to develop cutting-edge solutions that keep our clients ahead of the curve.",
  },
  {
    icon: "🤝",
    title: "Integrity",
    description: "Transparency and honesty are at the core of everything we do — with clients, partners, and each other.",
  },
  {
    icon: "🚀",
    title: "Excellence",
    description: "We set high standards and hold ourselves accountable for delivering outstanding results every time.",
  },
  {
    icon: "🌍",
    title: "Impact",
    description: "Our work creates measurable positive outcomes for businesses and the communities they serve.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">Who We Are</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-gray-900">About AcmeCorp</h2>
          <p className="mt-5 text-lg text-gray-500 leading-relaxed">
            Founded in 2009, AcmeCorp has grown from a small startup into a global technology leader,
            serving clients across 30+ countries with a passion for innovation and excellence.
          </p>
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          {/* Image placeholder */}
          <div className="relative">
            <div className="aspect-video bg-gradient-to-br from-blue-100 to-indigo-200 rounded-3xl flex items-center justify-center">
              <span className="text-6xl">🏢</span>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white rounded-2xl p-6 shadow-xl">
              <p className="text-4xl font-extrabold">15+</p>
              <p className="text-sm font-medium opacity-80">Years of Excellence</p>
            </div>
          </div>

          {/* Text */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-5">
              A Team Dedicated to Your Success
            </h3>
            <p className="text-gray-500 leading-relaxed mb-5">
              At AcmeCorp, we believe that technology should work for people — not the other way around.
              Our multidisciplinary team of engineers, designers, and strategists collaborate closely
              with clients to understand their unique challenges and craft tailored solutions.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              From startups to Fortune 500 companies, we've helped hundreds of organizations
              transform their operations, delight their customers, and achieve ambitious goals.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Countries Served", value: "30+" },
                { label: "Projects Delivered", value: "500+" },
                { label: "Team Members", value: "50+" },
                { label: "Awards Won", value: "20+" },
              ].map((item) => (
                <div key={item.label} className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-2xl font-bold text-blue-600">{item.value}</p>
                  <p className="text-sm text-gray-500 mt-1">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Vision & Mission */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-blue-600 text-white rounded-3xl p-10">
            <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
            <p className="leading-relaxed opacity-90">
              To be the most trusted technology partner for businesses worldwide, enabling them to
              harness the full potential of digital innovation to create lasting value.
            </p>
          </div>
          <div className="bg-gray-50 rounded-3xl p-10">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-500 leading-relaxed">
              To deliver exceptional technology solutions with integrity and expertise, empowering
              organizations to grow, compete, and thrive in the digital age.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="text-center mb-10">
          <h3 className="text-2xl font-bold text-gray-900">Our Core Values</h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <div key={v.title} className="bg-gray-50 rounded-2xl p-6 hover:shadow-md transition-shadow">
              <span className="text-4xl mb-4 block">{v.icon}</span>
              <h4 className="text-lg font-bold text-gray-900 mb-2">{v.title}</h4>
              <p className="text-sm text-gray-500 leading-relaxed">{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
