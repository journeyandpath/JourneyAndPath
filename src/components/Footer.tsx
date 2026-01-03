import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full">
      {/* Logo Section - Big & First */}
      <div className="w-full bg-background px-4 flex flex-col items-center justify-center overflow-hidden">
        <div className="relative w-full bg-background py-16 px-0 md:px-16">
          <h2
            className="font-geist text-[clamp(2.5rem,15vw,11rem)] font-semibold tracking-tighter uppercase leading-none bg-clip-text text-transparent bg-gradient-to-b from-[#006BDD] to-white mx-auto text-center"
          >
            JOURNEY & PATH
          </h2>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="w-full bg-background py-16 px-4 md:px-16">
        <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-foreground">Al Journey</h3>

            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">Address:</p>
              <p className="text-sm text-muted-foreground">Porur, Chennai, India</p>
            </div>

            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">Contact:</p>
              <p className="text-sm text-muted-foreground">+91 978734838</p>
            </div>

            <div className="space-y-1">
              <p className="text-sm font-medium text-foreground">Email:</p>
              <p className="text-sm text-muted-foreground">enquiry@aljourney.com</p>
            </div>
          </div>

          {/* Social Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-foreground">Social Links</h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Instagram
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Facebook
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Whatsapp
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-foreground">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Tour Packages
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Top Destination
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Services
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="w-full bg-black py-4 px-4">
        <p className="text-center text-sm text-white">
          © 2026 Journey & Path - All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
