import { Send } from "lucide-react";
import { footerList } from "../data/data";

const Footer = () => {
  return (
    <footer className="bg-neutral-800 py-16">
      <div className="container">
        {/* footer top */}
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1fr_0.7fr_0.7fr_0.7fr]">
          {/* footer brand */}
          <div className="">
            <div className="">
              <img src="/images/footer-logo.png" alt="footer logo" />
            </div>
            <p className="mt-3">
              Simple, secure, and smart payments built for everyday use.
            </p>
          </div>

          {/* footer list */}
          {footerList.map((i) => (
            <div key={i.id}>
              <p className="mb-3 text-xl font-semibold text-white">{i.title}</p>
              <ul className="grid gap-3">
                {i.links.map((link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-neutral-300 transition-colors hover:text-neutral-50"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {/* Newsletter */}
          <div>
            <h4 className="text-left font-semibold text-white">
              Newsletter Signup
            </h4>
            <p className="mt-3 mb-5">
              Stay updated with the latest features and offers.
            </p>
            <div className="relative max-w-75 rounded-full bg-white">
              <input
                type="email"
                placeholder="Your Email"
                className="h-full w-full rounded-full py-4 indent-5"
                required
              />
              <button
                type="submit"
                className="absolute top-1/2 right-2 flex h-[80%] w-18 -translate-y-1/2 items-center justify-center rounded-full bg-purple-400 text-white transition-colors hover:bg-purple-700"
              >
                <Send size={24} />
              </button>
            </div>
          </div>
        </div>
        {/* footer bottom */}
        <p className="mt-16 text-center">
          &copy; {new Date().getFullYear()} Monexa All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
