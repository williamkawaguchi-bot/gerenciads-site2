import React from 'react';
import { Link } from 'react-router-dom';
import Logo from '@/components/brand/Logo';
import { Mail, Phone, Linkedin, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0F2547] text-white/80">
      <div className="container-page py-16 grid gap-10 md:grid-cols-4">
        <div>
          <Logo variant="light" />
          <p className="mt-4 text-sm leading-relaxed text-white/70">
            A results-driven digital marketing agency turning ad spend into sustainable growth for ambitious brands.
          </p>
          <div className="mt-6 flex gap-3">
            {[Linkedin, Instagram, Facebook].map((Icon, i) => (
              <a key={i} href="#" target="_blank" rel="noreferrer"
                className="w-9 h-9 grid place-items-center rounded-full border border-white/20 hover:bg-gold hover:text-navy hover:border-gold transition-colors">
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Navigate</h4>
          <ul className="space-y-2 text-sm">
            {[['/','Home'],['/services','Services'],['/blog','Blog'],['/cases','Cases'],['/contact','Contact']].map(([to,label]) => (
              <li key={to}><Link to={to} className="hover:text-gold transition-colors">{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Services</h4>
          <ul className="space-y-2 text-sm">
            <li>Paid Media</li>
            <li>Search Engine Optimization</li>
            <li>Content Creation</li>
            <li>Email Marketing</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><Mail size={14} className="text-gold"/> william@gerenciads.com</li>
            <li className="flex items-center gap-2"><Phone size={14} className="text-gold"/> +55 (11) 9 5129-8506</li>
            <li className="text-white/60">Mon–Fri · 9am–6pm BRT</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-white/60">
          <p>© {new Date().getFullYear()} GerenciAds Digital Marketing. All rights reserved.</p>
          <p>Results that move your business.</p>
        </div>
      </div>
    </footer>
  );
}