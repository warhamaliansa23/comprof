const footerLinks = {
  Company: ["About Us", "Careers", "Blog", "Press"],
  Services: ["Software Development", "UI/UX Design", "Data Analytics", "Cloud Solutions"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a href="#home" className="text-2xl font-bold text-white">
              Acme<span className="text-blue-400">Corp</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-gray-400 max-w-xs">
              Building the future through innovative technology solutions. Trusted by 200+ companies worldwide.
            </p>
            <div className="mt-6 flex gap-3">
              {["Twitter", "LinkedIn", "GitHub"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center text-xs font-semibold transition-colors"
                  aria-label={social}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-white font-semibold mb-4 text-sm">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} AcmeCorp. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            Made with ❤️ by the AcmeCorp Team
          </p>
        </div>
      </div>
    </footer>
  );
}
