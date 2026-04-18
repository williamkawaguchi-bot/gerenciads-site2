import React, { useState } from 'react';
import { Mail, Check } from 'lucide-react';

export default function NewsletterStrip() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setDone(true);
  };

  return (
    <section className="section-pad">
      <div className="container-page">
        <div className="reveal rounded-3xl bg-navy text-white p-10 md:p-14 relative overflow-hidden">
          <div className="absolute -right-10 -top-10 w-72 h-72 rounded-full bg-gold/20 blur-3xl"/>
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] uppercase text-gold mb-3">Newsletter</p>
              <h3 className="font-heading font-extrabold text-3xl md:text-4xl leading-tight">Get growth playbooks in your inbox.</h3>
              <p className="mt-3 text-white/70 max-w-md">One tactical email every other Tuesday. Frameworks, teardowns, and the metrics that matter. Unsubscribe anytime.</p>
            </div>
            <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50"/>
                <input
                  type="email" required value={email}
                  onChange={(e)=>setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full pl-11 pr-4 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-gold"
                />
              </div>
              <button type="submit" className="px-6 py-4 rounded-full bg-gold text-navy font-bold hover:brightness-95 transition-all">
                {done ? <span className="inline-flex items-center gap-2"><Check size={16}/>Subscribed</span> : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}