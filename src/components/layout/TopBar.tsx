'use client';

import { useState } from 'react';
import Link from 'next/link';

export function TopBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-outline-variant px-6 md:px-10 py-3 glass-panel">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4 text-primary-container">
          <div className="size-6">
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 6H42L36 24L42 42H6L12 24L6 6Z" fill="currentColor" />
            </svg>
          </div>
          <h2 className="text-on-surface text-lg font-bold leading-tight tracking-[-0.015em] font-headline-md">
            NexusSaaS
          </h2>
        </div>
        
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-9">
          <Link className="text-on-surface-variant text-sm font-medium leading-normal hover:text-primary-container transition-colors" href="/about">
            About
          </Link>
          <Link className="text-on-surface-variant text-sm font-medium leading-normal hover:text-primary-container transition-colors" href="/team">
            Team
          </Link>
          <Link className="text-on-surface-variant text-sm font-medium leading-normal hover:text-primary-container transition-colors" href="/services">
            Services
          </Link>
          <Link className="text-on-surface-variant text-sm font-medium leading-normal hover:text-primary-container transition-colors" href="/solutions">
            Solutions
          </Link>
          <Link className="text-on-surface-variant text-sm font-medium leading-normal hover:text-primary-container transition-colors" href="/case-studies">
            Case Studies
          </Link>
          <Link className="text-on-surface-variant text-sm font-medium leading-normal hover:text-primary-container transition-colors" href="/contact">
            Contact
          </Link>
        </nav>
      </div>

      <div className="flex flex-1 justify-end gap-4 md:gap-6 items-center">
        <label className="hidden md:flex flex-col min-w-40 h-10! max-w-64">
          <div className="flex w-full flex-1 items-stretch rounded-lg h-full glass-panel">
            <div className="text-primary-fixed-dim flex border-none items-center justify-center pl-4 rounded-l-lg" data-icon="search">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input
              className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-transparent h-full placeholder:text-outline px-4 pl-2 text-sm font-normal leading-normal"
              placeholder="Search protocol..."
            />
          </div>
        </label>
        
        <button className="hidden md:flex min-w-30 cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary-container text-on-primary-container text-sm font-bold tracking-[0.015em] hover:brightness-110 transition-all neon-glow-cyan">
          <span className="truncate">Launch Terminal</span>
        </button>
        
        <div
          className="hidden md:block bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border border-outline-variant"
          data-alt="A sophisticated user profile avatar with a futuristic digital interface overlay, featuring subtle cyan circuit patterns and a high-tech biometric scan aesthetic in a dark cyberpunk environment."
          style={{
            backgroundImage:
              "url(\"https://lh3.googleusercontent.com/aida-public/AB6AXuCj0WfVk0UNUUSgntpcjDrLdP4YiBOTHy8seWXoQeH6G-7-YHGIN0kV_6-H49BwVhurUie_LDESs5GJiPgG0_ZaxgC5rZ840SANXuJ-iGhmAnufNwtmnCRP5iJw7lVpe4tYhC9FdjxY_4VO-ZAh4JP_ii1Yjd-Q1avelEUkOd6dDc61FptTqw7hgrmoNkmj2F_l_dI0nVmCzQd9M8dizSUJbUs-Q2LSPdvFj8tApCahBSC0N_UwKHtqB0DIArK4OW7CSYGC9zmrnG0J\")",
          }}
        />

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden flex items-center justify-center p-2 rounded-lg hover:bg-surface-container-high transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className="material-symbols-outlined text-on-surface">
            {isMobileMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 glass-panel border-b border-outline-variant p-4 flex flex-col gap-4">
          <nav className="flex flex-col gap-4">
            <Link 
              className="text-on-surface-variant text-sm font-medium leading-normal hover:text-primary-container transition-colors py-2" 
              href="/about"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link 
              className="text-on-surface-variant text-sm font-medium leading-normal hover:text-primary-container transition-colors py-2" 
              href="/team"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Team
            </Link>
            <Link 
              className="text-on-surface-variant text-sm font-medium leading-normal hover:text-primary-container transition-colors py-2" 
              href="/services"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Services
            </Link>
            <Link 
              className="text-on-surface-variant text-sm font-medium leading-normal hover:text-primary-container transition-colors py-2" 
              href="/solutions"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Solutions
            </Link>
            <Link 
              className="text-on-surface-variant text-sm font-medium leading-normal hover:text-primary-container transition-colors py-2" 
              href="/case-studies"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Case Studies
            </Link>
            <Link 
              className="text-on-surface-variant text-sm font-medium leading-normal hover:text-primary-container transition-colors py-2" 
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>
          </nav>
          
          <div className="flex flex-col gap-4 pt-4 border-t border-outline-variant">
            <label className="flex flex-col">
              <div className="flex w-full flex-1 items-stretch rounded-lg h-10 glass-panel">
                <div className="text-primary-fixed-dim flex border-none items-center justify-center pl-4 rounded-l-lg">
                  <span className="material-symbols-outlined">search</span>
                </div>
                <input
                  className="form-input flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-white focus:outline-0 focus:ring-0 border-none bg-transparent h-full placeholder:text-outline px-4 pl-2 text-sm font-normal leading-normal"
                  placeholder="Search protocol..."
                />
              </div>
            </label>
            
            <button className="flex min-w-30 cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary-container text-on-primary-container text-sm font-bold tracking-[0.015em] hover:brightness-110 transition-all neon-glow-cyan">
              <span className="truncate">Launch Terminal</span>
            </button>
            
            <div
              className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 border border-outline-variant mx-auto"
              data-alt="A sophisticated user profile avatar with a futuristic digital interface overlay, featuring subtle cyan circuit patterns and a high-tech biometric scan aesthetic in a dark cyberpunk environment."
              style={{
                backgroundImage:
                  "url(\"https://lh3.googleusercontent.com/aida-public/AB6AXuCj0WfVk0UNUUSgntpcjDrLdP4YiBOTHy8seWXoQeH6G-7-YHGIN0kV_6-H49BwVhurUie_LDESs5GJiPgG0_ZaxgC5rZ840SANXuJ-iGhmAnufNwtmnCRP5iJw7lVpe4tYhC9FdjxY_4VO-ZAh4JP_ii1Yjd-Q1avelEUkOd6dDc61FptTqw7hgrmoNkmj2F_l_dI0nVmCzQd9M8dizSUJbUs-Q2LSPdvFj8tApCahBSC0N_UwKHtqB0DIArK4OW7CSYGC9zmrnG0J\")",
              }}
            />
          </div>
        </div>
      )}
    </header>
  );
}
