
import React, { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2, Info, ShieldCheck, AlertCircle, MessageSquare } from 'lucide-react';
import { BUSINESS_INFO, SERVICES } from '../constants';

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  city?: string;
}

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    city: '',
    message: ''
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validate = (data: typeof formData): FormErrors => {
    const newErrors: FormErrors = {};
    if (data.name.trim().length < 2) newErrors.name = 'Please enter your full name.';
    const phoneRegex = /^(\+?1-?)?(\([2-9][0-9]{2}\)|[2-9][0-9]{2})[-. ]?[0-9]{3}[-. ]?[0-9]{4}$/;
    if (!data.phone.trim()) {
      newErrors.phone = 'Phone number is required.';
    } else if (!phoneRegex.test(data.phone.trim())) {
      newErrors.phone = 'Please enter a valid phone number.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (data.email.trim() && !emailRegex.test(data.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!data.service) newErrors.service = 'Please select a service.';
    if (data.city.trim().length < 2) newErrors.city = 'Please enter your city.';
    return newErrors;
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setTouched({ ...touched, [e.target.name]: true });
  };

  useEffect(() => {
    const validationErrors = validate(formData);
    const visibleErrors: FormErrors = {};
    Object.keys(validationErrors).forEach((key) => {
      if (touched[key as keyof FormErrors]) {
        visibleErrors[key as keyof FormErrors] = validationErrors[key as keyof FormErrors];
      }
    });
    setErrors(visibleErrors);
  }, [formData, touched]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = Object.keys(formData).reduce((acc, key) => ({ ...acc, [key]: true }), {});
    setTouched(allTouched);
    const validationErrors = validate(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstError = Object.keys(validationErrors)[0];
      document.getElementById(firstError)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    setIsSubmitting(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const generateSmsLink = () => {
    const text = `Hi Alexander! My name is ${formData.name}. I'm in ${formData.city} and I'd like a free estimate for ${formData.service}. ${formData.message ? `Note: ${formData.message}` : ''}`;
    return `sms:+1${BUSINESS_INFO.phoneClean}?body=${encodeURIComponent(text)}`;
  };

  const getInputClass = (fieldName: keyof FormErrors) => {
    const baseClass = "w-full bg-slate-50 border rounded-xl px-5 py-4 focus:ring-2 outline-none transition-all font-medium";
    const errorClass = errors[fieldName] ? "border-red-500 focus:ring-red-200" : "border-slate-200 focus:ring-brand-green focus:border-transparent";
    return `${baseClass} ${errorClass}`;
  };

  if (submitted) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 py-24 px-4">
        <div className="max-w-xl w-full text-center animate-fadeIn bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-100">
          <div className="w-24 h-24 bg-brand-green text-brand-dark rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
            <CheckCircle2 size={48} />
          </div>
          <h1 className="text-4xl font-heading font-black text-brand-blue mb-4">Request Received!</h1>
          <p className="text-xl text-slate-600 mb-10">
            Thanks, {formData.name}. Alexander will review your request shortly. 
            <span className="block mt-4 font-bold text-brand-blue">Want a faster response? Text this info directly to Alexander!</span>
          </p>
          
          <div className="flex flex-col space-y-4">
            <a 
              href={generateSmsLink()}
              className="bg-brand-green text-brand-dark px-8 py-5 rounded-2xl font-black text-xl flex items-center justify-center space-x-3 shadow-lg hover:scale-105 transition-transform"
            >
              <MessageSquare size={24} />
              <span>Send via Text Now</span>
            </a>
            <button 
              onClick={() => {
                setSubmitted(false);
                setFormData({ name: '', phone: '', email: '', service: '', city: '', message: '' });
                setTouched({});
              }}
              className="text-slate-400 font-bold hover:text-brand-blue transition-colors text-sm uppercase tracking-widest"
            >
              Back to Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 py-24 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-brand-green text-sm font-black uppercase tracking-[0.3em] mb-4">Get A Quote</h1>
          <h2 className="text-5xl font-heading font-black text-brand-blue mb-6">Request Your Free Estimate</h2>
          <p className="text-xl text-slate-600">
            Fill out the form below. For the fastest response, feel free to text us directly!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 h-full">
              <h3 className="text-2xl font-black text-brand-blue mb-8 uppercase">Direct Contact</h3>
              <div className="space-y-10">
                <a href={`sms:+1${BUSINESS_INFO.phoneClean}`} className="flex items-start space-x-6 group">
                  <div className="bg-brand-green/10 p-4 rounded-2xl text-brand-green group-hover:bg-brand-green group-hover:text-brand-dark transition-all">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <span className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Text Us Directly</span>
                    <span className="block text-xl font-black text-slate-800 transition-colors group-hover:text-brand-green">{BUSINESS_INFO.phone}</span>
                  </div>
                </a>
                <a href={`tel:${BUSINESS_INFO.phoneClean}`} className="flex items-start space-x-6 group">
                  <div className="bg-brand-blue/10 p-4 rounded-2xl text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-all">
                    <Phone size={24} />
                  </div>
                  <div>
                    <span className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Call Us</span>
                    <span className="block text-xl font-black text-slate-800 transition-colors group-hover:text-brand-blue">{BUSINESS_INFO.phone}</span>
                  </div>
                </a>
                <a href={`mailto:${BUSINESS_INFO.email}`} className="flex items-start space-x-6 group">
                  <div className="bg-slate-100 p-4 rounded-2xl text-slate-500 group-hover:bg-brand-blue group-hover:text-white transition-all">
                    <Mail size={24} />
                  </div>
                  <div className="overflow-hidden">
                    <span className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-1">Email Us</span>
                    <span className="block text-lg font-black text-slate-800 transition-colors group-hover:text-brand-green break-all">{BUSINESS_INFO.email}</span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-8 md:p-12 rounded-3xl shadow-2xl border border-slate-100">
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <label htmlFor="name" className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Full Name *</label>
                    <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange} onBlur={handleBlur} placeholder="John Doe" className={getInputClass('name')} />
                    {errors.name && <div className="flex items-center mt-1 text-red-500 text-xs font-bold animate-fadeIn"><AlertCircle size={12} className="mr-1" />{errors.name}</div>}
                  </div>
                  <div className="relative">
                    <label htmlFor="phone" className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Phone Number *</label>
                    <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange} onBlur={handleBlur} placeholder="561-695-7022" className={getInputClass('phone')} />
                    {errors.phone && <div className="flex items-center mt-1 text-red-500 text-xs font-bold animate-fadeIn"><AlertCircle size={12} className="mr-1" />{errors.phone}</div>}
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative">
                    <label htmlFor="email" className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Email Address</label>
                    <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} onBlur={handleBlur} placeholder="john@example.com" className={getInputClass('email')} />
                    {errors.email && <div className="flex items-center mt-1 text-red-500 text-xs font-bold animate-fadeIn"><AlertCircle size={12} className="mr-1" />{errors.email}</div>}
                  </div>
                  <div className="relative">
                    <label htmlFor="city" className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">City / Location *</label>
                    <input type="text" id="city" name="city" required value={formData.city} onChange={handleChange} onBlur={handleBlur} placeholder="e.g. Boca Raton" className={getInputClass('city')} />
                    {errors.city && <div className="flex items-center mt-1 text-red-500 text-xs font-bold animate-fadeIn"><AlertCircle size={12} className="mr-1" />{errors.city}</div>}
                  </div>
                </div>
                <div className="relative">
                  <label htmlFor="service" className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Service Needed *</label>
                  <select id="service" name="service" required value={formData.service} onChange={handleChange} onBlur={handleBlur} className={getInputClass('service')}>
                    <option value="">Select a service...</option>
                    {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
                    <option value="Other / Multiple">Other / Multiple</option>
                  </select>
                  {errors.service && <div className="flex items-center mt-1 text-red-500 text-xs font-bold animate-fadeIn"><AlertCircle size={12} className="mr-1" />{errors.service}</div>}
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Message (Optional)</label>
                  <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange} onBlur={handleBlur} placeholder="Tell us more about your project..." className="w-full bg-slate-50 border border-slate-200 rounded-xl px-5 py-4 focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none transition-all font-medium resize-none"></textarea>
                </div>
                <button type="submit" disabled={isSubmitting} className={`w-full bg-brand-green text-brand-dark py-5 rounded-2xl font-black text-xl flex items-center justify-center space-x-3 shadow-xl transition-all ${isSubmitting ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-brand-green/20 hover:scale-[1.02]'}`}>
                  {isSubmitting ? <><div className="w-5 h-5 border-2 border-brand-dark border-t-transparent rounded-full animate-spin"></div><span>Submitting...</span></> : <><Send size={20} /><span>Request Free Estimate</span></>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
