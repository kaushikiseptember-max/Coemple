import React, { useEffect, useState } from 'react';
import { Outlet, Link, NavLink } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { ArrowRight, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

const navLinks = [
  { name: 'Features', path: '/#product-overview', hash: '#product-overview' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export const PublicLayout: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0B0D] text-[#F7F7F9]">
      <header
        className={cn(
          'sticky top-0 z-40 border-b transition-[height,background-color,border-color] duration-300',
          scrolled
            ? 'border-[#27272F]/90 bg-[#0B0B0D]/88 backdrop-blur-md'
            : 'border-transparent bg-[#0B0B0D]/70 backdrop-blur-sm'
        )}
      >
        <div
          className={cn(
            'mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 transition-[height] duration-300',
            scrolled ? 'h-14' : 'h-16'
          )}
        >
          <Link to="/" className="flex items-center gap-2">
            <img src="/logo.svg" alt="CoEmple" width={40} height={40} className="h-10 w-10 object-contain" />
            <span className="text-base font-bold tracking-tight text-[#F7F7F9]">CoEmple</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((item) =>
              item.hash ? (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className="text-xs font-semibold tracking-wide uppercase transition-colors text-[#A1A1AA] hover:text-white"
                >
                  {item.name}
                </Link>
              ) : (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'text-xs font-semibold tracking-wide uppercase transition-colors',
                      isActive ? 'text-[#8F7CFF]' : 'text-[#A1A1AA] hover:text-white'
                    )
                  }
                >
                  {item.name}
                </NavLink>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/app" className="group">
              <Button
                size="sm"
                variant="outline"
                className="border-white/20 text-white hover:border-[#8F7CFF] hover:bg-[rgba(143,124,255,0.08)] hover:text-white"
                rightIcon={
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                }
              >
                Sign In
              </Button>
            </Link>
            <button
              type="button"
              className="md:hidden rounded-md p-2 text-[#A1A1AA] hover:bg-[#1A1A1F] hover:text-white"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-[#27272F] bg-[#0B0B0D] px-4 pb-4 pt-2">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 text-sm font-medium text-[#A1A1AA] hover:text-white"
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-[#27272F] bg-[#0B0B0D] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <img src="/logo.svg" alt="CoEmple" width={36} height={36} className="h-9 w-9 object-contain" />
                <span className="font-bold text-sm">CoEmple</span>
              </div>
              <p className="text-xs text-[#A1A1AA] leading-relaxed max-w-xs">
                One system for opportunity, people, workflows and the data behind growth.
              </p>
              <p className="text-[11px] text-[#71717A]">Find relevant work. Give your team better information.</p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F7F7F9] mb-3">Growth</h4>
              <ul className="space-y-2 text-xs text-[#A1A1AA]">
                <li><Link to="/#product-overview" className="hover:text-[#8F7CFF]">Opportunity Discovery</Link></li>
                <li><Link to="/#product-workflow" className="hover:text-[#8F7CFF]">AI Sales Workflow</Link></li>
                <li><Link to="/#handoff" className="hover:text-[#8F7CFF]">Human Handoff</Link></li>
                <li><Link to="/#reports" className="hover:text-[#8F7CFF]">Customer Intelligence</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F7F7F9] mb-3">Workforce</h4>
              <ul className="space-y-2 text-xs text-[#A1A1AA]">
                <li><Link to="/#workforce" className="hover:text-[#8F7CFF]">Employee Productivity</Link></li>
                <li><Link to="/#recruitment" className="hover:text-[#8F7CFF]">Recruitment Intelligence</Link></li>
                <li><Link to="/features" className="hover:text-[#8F7CFF]">Platform Features</Link></li>
                <li><Link to="/about" className="hover:text-[#8F7CFF]">Company</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#F7F7F9] mb-3">Platform</h4>
              <ul className="space-y-2 text-xs text-[#A1A1AA]">
                <li><Link to="/pricing" className="hover:text-[#8F7CFF]">Pricing</Link></li>
                <li><Link to="/contact" className="hover:text-[#8F7CFF]">Contact</Link></li>
                <li><Link to="/app" className="hover:text-[#8F7CFF]">Sign In</Link></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-[#27272F] flex flex-col sm:flex-row items-center justify-between text-xs text-[#71717A] gap-4">
            <p>© 2026 CoEmple Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <span>Privacy Policy</span>
              <span>Terms of Service</span>
              <span>Security</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
