import {
  Facebook,
  Instagram,
  Youtube,
  ArrowUpRight,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { siX } from "simple-icons/icons";

export default function Footer() {
  const copyrightYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Corporate Profile", path: "/corporate-profile" },
    { name: "Products", path: "/products" },
    { name: "After Sales Service", path: "/after-sale" },
    { name: "Contact Us", path: "/contact" },
  ];

  const productLinks = [
    { name: "Railway Applications", link: "/products?category=Category-1" },
    {
      name: "On Board Weighing Systems",
      link: "/products?category=Category-2",
    },
    { name: "Industrial Applications", link: "/products?category=Category-3" },
  ];

  return (
    <footer className="bg-[#171B22] text-gray-400">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Information */}
          <div>
            <Link to="/" className="inline-block mb-5">
              <h2 className="text-3xl font-bold tracking-wide text-white">
                SEN<span className="text-[#38A946]">LOGIC</span>
              </h2>
            </Link>

            <div className="w-14 h-1 bg-[#38A946] mb-6 rounded-full" />

            <p className="text-sm leading-7 text-gray-400">
              Delivering innovative industrial automation, weighing solutions
              and intelligent engineering systems for industries worldwide.
            </p>

            {/* <div className="flex items-center gap-2 mt-6 text-sm">
              <Globe2 size={18} className="text-[#38A946]" />
              <span>Serving clients in 70+ countries</span>
            </div> */}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-base mb-6">
              QUICK LINKS
            </h3>

            <div className="w-10 h-1 bg-[#38A946] mb-6 rounded-full" />

            <ul className="space-y-4 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="flex items-center gap-2 hover:text-[#38A946] transition-colors duration-300"
                  >
                    <ChevronRight size={15} className="text-[#38A946]" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Solutions */}
          <div>
            <h3 className="text-white font-semibold text-base mb-6">
              OUR SOLUTIONS
            </h3>

            <div className="w-10 h-1 bg-[#38A946] mb-6 rounded-full" />

            <ul className="space-y-4 text-sm">
              {productLinks.map((product, index) => (
                <li key={index}>
                  <a
                    href={product.link}
                    className="flex items-start gap-2 hover:text-[#38A946] transition-colors duration-300"
                  >
                    <ChevronRight
                      size={15}
                      className="text-[#38A946] mt-0.5 shrink-0"
                    />
                    {product.name}
                  </a>
                </li>
              ))}
            </ul>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 mt-6 text-sm font-medium text-[#38A946] hover:text-white transition-colors"
            >
              Explore All Products
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="text-white font-semibold text-base mb-6">
              CONNECT WITH US
            </h3>

            <div className="w-10 h-1 bg-[#38A946] mb-6 rounded-full" />

            <p className="text-sm leading-7 mb-6">
              Looking for reliable industrial weighing and automation solutions?
              Get in touch with our team.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#38A946] text-white px-5 py-3 rounded-md text-sm font-semibold hover:bg-[#2d9239] transition-all duration-300"
            >
              Contact Our Team
              <ArrowUpRight size={17} />
            </Link>

            {/* Social Media */}
            <div className="flex items-center gap-3 mt-8">
              <a
                href="https://www.facebook.com/people/Senlogic/61563415796926/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 flex items-center justify-center rounded-md bg-[#252B35] text-white hover:bg-[#2980C2] transition-all duration-300"
              >
                <Facebook size={17} />
              </a>

              <a
                href="https://www.youtube.com/@senlogicautomationpvtltd"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 flex items-center justify-center rounded-md bg-[#252B35] text-white hover:bg-[#D2151E] transition-all duration-300"
              >
                <Youtube size={17} />
              </a>

              <a
                href="https://x.com/Senlogic1839021"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="w-9 h-9 flex items-center justify-center rounded-md bg-[#252B35] text-white hover:bg-black transition-all duration-300"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-current"
                  aria-hidden="true"
                >
                  <path d={siX.path} />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/senlogic_automation/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 flex items-center justify-center rounded-md bg-[#252B35] text-white hover:bg-[#C13584] transition-all duration-300"
              >
                <Instagram size={17} />
              </a>
            </div>
          </div>
        </div>

        {/* Global Presence */}
        {/* <div className="mt-14 p-6 rounded-lg border border-[#303742] bg-[#1E242D]">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <div className="w-12 h-12 shrink-0 rounded-lg bg-[#38A946]/10 flex items-center justify-center">
              <Factory size={25} className="text-[#38A946]" />
            </div>

            <div>
              <h3 className="text-white font-semibold mb-2">
                Global Presence, Engineering Excellence
              </h3>

              <p className="text-sm leading-6 text-gray-400">
                Serving industries across the United States, United Kingdom,
                Singapore, South Africa, Germany, Canada, Australia,
                Netherlands, Norway, UAE, Finland and many more countries.
              </p>
            </div>
          </div>
        </div> */}
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-[#303742]">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-center md:text-left">
            © {copyrightYear}{" "}
            <span className="text-white font-semibold">Senlogic</span>. All
            Rights Reserved.
          </p>

          <div className="flex items-center gap-3 text-xs">
            <Link to="/" className="hover:text-[#38A946] transition-colors">
              Privacy Policy
            </Link>

            <span className="text-gray-600">|</span>

            <Link to="/" className="hover:text-[#38A946] transition-colors">
              Terms & conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
