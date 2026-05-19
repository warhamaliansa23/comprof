const team = [
  {
    name: "Alexandra Chen",
    role: "CEO & Co-Founder",
    bio: "15+ years in tech leadership. Former VP Engineering at Google. Passionate about building products that make a difference.",
    initials: "AC",
    color: "bg-blue-500",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Marcus Johnson",
    role: "CTO & Co-Founder",
    bio: "Full-stack wizard and cloud architect. Led engineering teams at Stripe and Airbnb before co-founding AcmeCorp.",
    initials: "MJ",
    color: "bg-indigo-500",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Priya Sharma",
    role: "Head of Design",
    bio: "Award-winning UX designer with a human-centered approach. Previously at Apple and Figma.",
    initials: "PS",
    color: "bg-purple-500",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "David Kim",
    role: "Head of Data Science",
    bio: "PhD in Machine Learning from MIT. Specializes in applying AI to real-world business problems at scale.",
    initials: "DK",
    color: "bg-cyan-500",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Sofia Rodriguez",
    role: "VP of Sales",
    bio: "10+ years in B2B enterprise sales. Grew revenue 5x at her previous company through strategic partnerships.",
    initials: "SR",
    color: "bg-rose-500",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "James Okafor",
    role: "Head of Engineering",
    bio: "Distributed systems expert. Loves open-source and mentoring the next generation of engineers.",
    initials: "JO",
    color: "bg-emerald-500",
    linkedin: "#",
    twitter: "#",
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">The People</span>
          <h2 className="mt-3 text-4xl md:text-5xl font-extrabold text-gray-900">Meet Our Team</h2>
          <p className="mt-5 text-lg text-gray-500 leading-relaxed">
            We're a diverse group of thinkers, builders, and problem-solvers united by a shared
            mission to create technology that matters.
          </p>
        </div>

        {/* Team grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member) => (
            <div
              key={member.name}
              className="group bg-gray-50 rounded-3xl p-8 hover:bg-white hover:shadow-xl border border-transparent hover:border-gray-100 transition-all duration-300"
            >
              {/* Avatar */}
              <div
                className={`w-16 h-16 ${member.color} rounded-2xl flex items-center justify-center text-white text-xl font-bold mb-5`}
              >
                {member.initials}
              </div>

              <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
              <p className="text-sm font-semibold text-blue-600 mt-1 mb-4">{member.role}</p>
              <p className="text-sm text-gray-500 leading-relaxed mb-6">{member.bio}</p>

              {/* Social links */}
              <div className="flex gap-3">
                <a
                  href={member.linkedin}
                  className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:bg-blue-600 hover:text-white transition-colors text-xs font-bold"
                  aria-label={`${member.name} LinkedIn`}
                >
                  in
                </a>
                <a
                  href={member.twitter}
                  className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 hover:bg-sky-500 hover:text-white transition-colors text-xs font-bold"
                  aria-label={`${member.name} Twitter`}
                >
                  X
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Join us CTA */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-gray-50 rounded-3xl px-10 py-8 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Want to join our team?</h3>
            <p className="text-gray-500 mb-6">
              We're always looking for talented people who are passionate about technology and innovation.
            </p>
            <a
              href="#contact"
              className="inline-block px-7 py-3 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors"
            >
              View Open Positions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
