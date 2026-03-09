import { Link } from "react-router-dom";
import { Linkedin, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import stifLogo from "@/assets/stif-logo.svg";

const Footer = () => (
  <footer className="border-t border-gray-200 bg-white pt-12 pb-6 text-gray-900">
    <div className="mx-auto max-w-7xl px-6">
      <div className="grid grid-cols-1 gap-10 pb-8 md:grid-cols-4">
        <div>
          <div className="mb-4 flex items-start gap-3">
            <img src={stifLogo} alt="STIF" className="h-10" />
            <p className="max-w-[170px] pt-1 text-[11px] leading-[1.25] text-gray-600">
              Sustainability Technology and Innovation Forum
            </p>
          </div>
          <p className="max-w-[320px] text-[11px] leading-[1.35] text-gray-600">
            Connecting ESG expertise with business execution through dedicated platforms.
          </p>
          <div className="flex items-center gap-2 pt-3">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:text-gray-900"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:text-gray-900"
              aria-label="Twitter"
            >
              <X className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-gray-900">Platform</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/about" className="transition-colors hover:text-gray-900">About</Link></li>
            <li><Link to="/faq" className="transition-colors hover:text-gray-900">FAQ</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-gray-900">Support</h4>
          <ul className="space-y-2 text-sm text-gray-600">
            <li><Link to="/terms" className="transition-colors hover:text-gray-900">Terms of service</Link></li>
            <li><Link to="/privacy" className="transition-colors hover:text-gray-900">Privacy policy</Link></li>
            <li><Link to="/cookies" className="transition-colors hover:text-gray-900">Cookie policy</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.08em] text-gray-900">Contact Us</h4>
          <Button asChild className="h-9 rounded-lg bg-[#5FB49C] px-8 text-xs font-bold uppercase tracking-[0.08em] text-[#0a142b] hover:bg-[#72c2ab]">
            <a href="mailto:info@stiforum.org">Contact</a>
          </Button>
        </div>
      </div>

      <div className="border-t border-gray-200 pt-5">
        <div className="flex flex-col gap-2 text-[11px] leading-relaxed text-gray-500 md:flex-row md:items-center md:justify-between md:gap-6">
          <p>© 2025 STIF - Sustainability Technology and Innovation Forum. All rights reserved.</p>
          <p className="md:mr-16">Built with purpose for a sustainable future.</p>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
