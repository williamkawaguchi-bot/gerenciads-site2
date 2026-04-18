import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';

const serviceOpts = ['Paid Media', 'SEO', 'Content Creation', 'Email Marketing'];

export default function ContactForm() {
  const [data, setData] = useState({
    name: '', company: '', email: '', phone: '',
    budget: '', services: [], message: '', consent: false,
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k, v) => setData((d)=>({ ...d, [k]: v }));
  const toggleService = (s) => setData((d)=>({
    ...d, services: d.services.includes(s) ? d.services.filter(x=>x!==s) : [...d.services, s]
  }));

  const validate = () => {
    const e = {};
    if (!data.name.trim()) e.name = 'Required';
    if (!data.company.trim()) e.company = 'Required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Valid email required';
    if (!data.message.trim() || data.message.length < 10) e.message = 'Tell us a bit more (10+ chars)';
    if (!data.consent) e.consent = 'Please accept to continue';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-white border border-border p-8 md:p-10 text-center">
        <div className="w-14 h-14 rounded-full bg-gold/20 grid place-items-center mx-auto">
          <CheckCircle2 size={28} className="text-navy"/>
        </div>
        <h3 className="mt-5 font-heading font-extrabold text-2xl text-navy">Thank you, {data.name.split(' ')[0]}!</h3>
        <p className="mt-3 text-muted-foreground max-w-md mx-auto">
          Your message is in. A strategist will review your details and reply within 1 business day with next steps for your free audit.
        </p>
        <button
          onClick={()=>{ setSubmitted(false); setData({ name:'', company:'', email:'', phone:'', budget:'', services:[], message:'', consent:false }); }}
          className="mt-6 text-sm font-semibold text-blue hover:text-navy transition-colors"
        >
          Send another message
        </button>
      </div>
    );
  }

  const field = (label, name, type='text', required=false) => (
    <div>
      <label className="text-xs font-semibold text-navy uppercase tracking-wider">{label}{required && <span className="text-destructive"> *</span>}</label>
      <input
        type={type} value={data[name]} onChange={(e)=>set(name, e.target.value)}
        className={`mt-1.5 w-full px-4 py-3 rounded-lg bg-white border ${errors[name] ? 'border-destructive' : 'border-border'} focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20 transition-all`}
      />
      {errors[name] && <p className="mt-1 text-xs text-destructive">{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-2xl bg-white border border-border p-7 md:p-9 space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
        {field('Full name',    'name',    'text',  true)}
        {field('Company',      'company', 'text',  true)}
        {field('Work email',   'email',   'email', true)}
        {field('Phone',        'phone',   'tel')}
      </div>

      <div>
        <label className="text-xs font-semibold text-navy uppercase tracking-wider">Monthly budget</label>
        <select value={data.budget} onChange={(e)=>set('budget', e.target.value)}
          className="mt-1.5 w-full px-4 py-3 rounded-lg bg-white border border-border focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20 transition-all">
          <option value="">Select a range…</option>
          <option>Under $2,000</option>
          <option>$2,000 – $5,000</option>
          <option>$5,000 – $15,000</option>
          <option>$15,000+</option>
        </select>
      </div>

      <div>
        <label className="text-xs font-semibold text-navy uppercase tracking-wider">Services you're interested in</label>
        <div className="mt-2 flex flex-wrap gap-2">
          {serviceOpts.map((s) => {
            const active = data.services.includes(s);
            return (
              <button type="button" key={s} onClick={()=>toggleService(s)}
                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${
                  active ? 'bg-navy text-white border-navy' : 'bg-white text-foreground/70 border-border hover:border-navy hover:text-navy'
                }`}>
                {s}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label className="text-xs font-semibold text-navy uppercase tracking-wider">How can we help? <span className="text-destructive">*</span></label>
        <textarea rows={4} value={data.message} onChange={(e)=>set('message', e.target.value)}
          className={`mt-1.5 w-full px-4 py-3 rounded-lg bg-white border ${errors.message ? 'border-destructive' : 'border-border'} focus:outline-none focus:border-blue focus:ring-2 focus:ring-blue/20 transition-all resize-none`}
          placeholder="Tell us about your business and growth goals…"
        />
        {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
      </div>

      <label className="flex items-start gap-3 cursor-pointer select-none">
        <input type="checkbox" checked={data.consent} onChange={(e)=>set('consent', e.target.checked)}
          className="mt-0.5 w-4 h-4 accent-navy"
        />
        <span className="text-sm text-muted-foreground">
          I agree to be contacted by GerenciAds regarding my inquiry. {errors.consent && <span className="text-destructive">· {errors.consent}</span>}
        </span>
      </label>

      <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-navy text-white font-bold hover:bg-blue transition-colors">
        Send Message <Send size={16}/>
      </button>
    </form>
  );
}