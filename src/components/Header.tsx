import React, { useState } from 'react';
import { Menu as LucideMenu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, MenuItem, ProductItem, HoveredLink } from "./ui/navbar-menu";
import { ModernButton } from './ui/ModernButton';
import { packages } from '@/data/packages';

const Header: React.FC = () => {
  const [active, setActive] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const scrollToSection = (sectionId: string) => {
    setActive(null);
    setMobileMenuOpen(false);
    if (!isHomePage) {
      window.location.href = `/#${sectionId}`;
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="max-w-[1400px] mx-auto relative flex items-center justify-between w-full px-4 md:ps-6 md:pe-1.5 py-2 md:py-1.5 bg-white rounded-xl z-[100]"
    >
      <Link to="/" className="font-hermeneus text-black text-center text-lg md:text-[22px] font-normal hover:opacity-80 transition-opacity" style={{ background: 'linear-gradient(rgb(0, 107, 221) 0%, rgb(0, 107, 221) 50%, rgb(0, 85, 179) 100%) text; -webkit-text-fill-color: transparent;' }}>
        Journey & Path
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden lg:block">
        <Menu setActive={setActive} className="border-none shadow-none py-2 px-0 bg-transparent">
          <Link to="/" className="text-black text-sm font-normal hover:text-[#006BDD] transition-colors">
            Home
          </Link>

          <MenuItem setActive={setActive} active={active} item="Tour Packages">
            <div className="grid grid-cols-1 gap-10 p-4">
              {packages.map((pkg) => (
                <ProductItem
                  key={pkg.id}
                  title={pkg.title}
                  href={`/packages/${pkg.slug}`}
                  src={pkg.image}
                  description={pkg.tagline}
                />
              ))}
            </div>
          </MenuItem>

          <MenuItem setActive={setActive} active={active} item="Top Destinations">
            <div className="flex flex-col space-y-4 text-sm">
              <HoveredLink onClick={() => scrollToSection('destinations')}>All Destinations</HoveredLink>
              <div className="h-px bg-neutral-200 dark:bg-neutral-800 my-2" />
              <HoveredLink href="/#destinations">Singapore</HoveredLink>
              <HoveredLink href="/#destinations">America</HoveredLink>
              <HoveredLink href="/#destinations">Canada</HoveredLink>
            </div>
          </MenuItem>

          <MenuItem setActive={setActive} active={active} item="Services">
            <div className="flex flex-col space-y-4 text-sm">
              <HoveredLink onClick={() => scrollToSection('services')}>Our Services</HoveredLink>
              <HoveredLink onClick={() => scrollToSection('services')}>Visa Assistance</HoveredLink>
              <HoveredLink onClick={() => scrollToSection('services')}>Hotel Booking</HoveredLink>
              <HoveredLink onClick={() => scrollToSection('services')}>Tour Guides</HoveredLink>
            </div>
          </MenuItem>

          <button
            onClick={() => scrollToSection('why-us')}
            className="text-black text-sm font-normal hover:text-[#006BDD] transition-colors"
          >
            Why Us
          </button>
        </Menu>
      </div>

      {/* Desktop Button */}
      <ModernButton
        onClick={() => scrollToSection('contact')}
        className="hidden md:flex"
        size="sm"
      >
        Enquire Now
      </ModernButton>

      {/* Mobile Menu Button */}
      <button
        className="lg:hidden p-2 text-black"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X size={24} /> : <LucideMenu size={24} />}
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-[calc(100%+8px)] left-0 right-0 bg-white rounded-xl shadow-xl p-6 flex flex-col gap-2 lg:hidden z-50 border border-gray-100 origin-top"
          >
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-black text-lg font-medium hover:text-[#006BDD] transition-colors py-3 border-b border-gray-50 flex items-center justify-between group">
              Home
              <LucideMenu className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </Link>
            <button onClick={() => scrollToSection('packages')} className="text-black text-lg font-medium hover:text-[#006BDD] transition-colors py-3 border-b border-gray-50 text-left flex items-center justify-between group">
              Tour Packages
              <LucideMenu className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button onClick={() => scrollToSection('destinations')} className="text-black text-lg font-medium hover:text-[#006BDD] transition-colors py-3 border-b border-gray-50 text-left flex items-center justify-between group">
              Top Destinations
              <LucideMenu className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button onClick={() => scrollToSection('services')} className="text-black text-lg font-medium hover:text-[#006BDD] transition-colors py-3 border-b border-gray-50 text-left flex items-center justify-between group">
              Services
              <LucideMenu className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <button onClick={() => scrollToSection('why-us')} className="text-black text-lg font-medium hover:text-[#006BDD] transition-colors py-3 text-left flex items-center justify-between group mb-2">
              Why Us
              <LucideMenu className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
            <ModernButton
              onClick={() => scrollToSection('contact')}
              className="w-full justify-center py-6"
              size="default"
            >
              Enquire Now
            </ModernButton>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
