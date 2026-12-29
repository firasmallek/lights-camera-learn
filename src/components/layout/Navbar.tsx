"use client";

import Link from "next/link";
import { useState } from "react";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);



  return (
    <header className="site-navbar w-full bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="site-navbar__container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="site-navbar__row flex justify-between items-center h-16 md:h-24">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
              <img
                src="/assets/zanzibar-2018/LCL_LOGO+FINAL-14.png"
                alt="Lights Camera Learn" 
                width={80} 
                height={80} 
                className="site-navbar__logo object-contain"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="site-navbar__desktop hidden lg:flex items-center space-x-6">
            <Link href="/" className="text-gray-600 hover:text-black text-sm font-fjalla uppercase tracking-widest">
              About
            </Link>
            
            {/* Internship Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('internship')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link href="/directors" className="text-gray-600 hover:text-black text-sm font-fjalla uppercase tracking-widest flex items-center py-2">
                Internship
              </Link>
              {activeDropdown === 'internship' && (
                <div className="absolute left-0 mt-0 w-56 bg-white border border-gray-100 shadow-lg py-2 z-50">
                  <Link href="/overview" className="block px-4 py-2 text-xs font-libre text-gray-600 hover:text-black hover:bg-gray-50">Travel</Link>
                  <Link href="/sawarly" className="block px-4 py-2 text-xs font-libre text-gray-600 hover:text-black hover:bg-gray-50">Sawarly</Link>
                  <Link href="/intenpositions" className="block px-4 py-2 text-xs font-libre text-gray-600 hover:text-black hover:bg-gray-50">Positions</Link>
                  <Link href="/updates" className="block px-4 py-2 text-xs font-libre text-gray-600 hover:text-black hover:bg-gray-50">Journal Entries</Link>
                  <Link href="/new-page-2" className="block px-4 py-2 text-xs font-libre text-gray-600 hover:text-black hover:bg-gray-50">Photographer&apos;s Spotlight</Link>
                  <Link href="/photo-gallery-1" className="block px-4 py-2 text-xs font-libre text-gray-600 hover:text-black hover:bg-gray-50">Gallery</Link>
                </div>
              )}
            </div>

            <Link href="/new-index-1" className="text-gray-600 hover:text-black text-sm font-fjalla uppercase tracking-widest">
              Stars
            </Link>
            <Link href="/partner-1" className="text-gray-600 hover:text-black text-sm font-fjalla uppercase tracking-widest">
              Partner
            </Link>

            {/* Apply Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setActiveDropdown('apply')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link href="/apply" className="text-gray-600 hover:text-black text-sm font-fjalla uppercase tracking-widest flex items-center py-2">
                Apply
              </Link>
              {activeDropdown === 'apply' && (
                <div className="absolute left-0 mt-0 w-48 bg-white border border-gray-100 shadow-lg py-2 z-50">
                  <Link href="/internship-application" className="block px-4 py-2 text-xs font-libre text-gray-600 hover:text-black hover:bg-gray-50">Apply to Intern</Link>
                  <Link href="/inscription" className="block px-4 py-2 text-xs font-libre text-gray-600 hover:text-black hover:bg-gray-50">Apply to Star</Link>
                  <Link href="/schools" className="block px-4 py-2 text-xs font-libre text-gray-600 hover:text-black hover:bg-gray-50">Schools</Link>
                </div>
              )}
            </div>

            <Link href="/faq" className="text-gray-600 hover:text-black text-sm font-fjalla uppercase tracking-widest">
              FAQ
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center p-2.5 rounded-md text-gray-800 hover:bg-gray-100 focus:outline-none"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <nav className="flex flex-col px-4 pt-2 pb-6 space-y-2">
            <Link href="/" className="text-gray-600 block py-2 text-sm font-fjalla uppercase tracking-widest">About</Link>
            
            <div className="py-2">
              <div className="text-gray-600 text-sm font-fjalla uppercase tracking-widest">Internship</div>
              <div className="pl-4 mt-2 space-y-2">
                <Link href="/overview" className="block text-xs font-libre text-gray-500">Travel</Link>
                <Link href="/sawarly" className="block text-xs font-libre text-gray-500">Sawarly</Link>
                <Link href="/intenpositions" className="block text-xs font-libre text-gray-500">Positions</Link>
                <Link href="/updates" className="block text-xs font-libre text-gray-500">Journal Entries</Link>
                <Link href="/new-page-2" className="block text-xs font-libre text-gray-500">Photographer&apos;s Spotlight</Link>
                <Link href="/photo-gallery-1" className="block text-xs font-libre text-gray-500">Gallery</Link>
              </div>
            </div>

            <Link href="/new-index-1" className="text-gray-600 block py-2 text-sm font-fjalla uppercase tracking-widest">Stars</Link>
            <Link href="/partner-1" className="text-gray-600 block py-2 text-sm font-fjalla uppercase tracking-widest">Partner</Link>

            <div className="py-2">
              <div className="text-gray-600 text-sm font-fjalla uppercase tracking-widest">Apply</div>
              <div className="pl-4 mt-2 space-y-2">
                <Link href="/internship-application" className="block text-xs font-libre text-gray-500">Apply to Intern</Link>
                <Link href="/inscription" className="block text-xs font-libre text-gray-500">Apply to Star</Link>
                <Link href="/schools" className="block text-xs font-libre text-gray-500">Schools</Link>
              </div>
            </div>

            <Link href="/faq" className="text-gray-600 block py-2 text-sm font-fjalla uppercase tracking-widest">FAQ</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
