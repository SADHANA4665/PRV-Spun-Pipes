import React, { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PRODUCTS, SITE_CONFIG } from '../data/siteData';

const INITIAL_FORM = {
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    product: PRODUCTS[0].name,
    location: '',
    message: '',
};

export function ContactSection() {
    const [form, setForm] = useState(INITIAL_FORM);
    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const validate = () => {
        const next = {};
        if (!form.fullName.trim()) next.fullName = 'Full name is required.';
        if (!form.phone.trim() || form.phone.trim().length < 7) next.phone = 'Enter a valid phone number.';
        if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            next.email = 'Enter a valid email address.';
        }
        if (!form.location.trim()) next.location = 'Project location is required.';
        if (!form.message.trim()) next.message = 'Please share your pipe dimensions or project requirement.';
        return next;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const errs = validate();
        setErrors(errs);
        if (Object.keys(errs).length === 0) {
            setSubmitted(true);
        }
    };

    return (
        <section
            id="contact"
            className="relative overflow-hidden bg-[#F7F8FA] py-24 text-[#102B46] sm:py-32"
        >
            <div className="pointer-events-none absolute -left-24 top-20 h-96 w-96 rounded-full bg-[#1769AA]/10 blur-3xl" />
            <div className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-[#F07828]/10 blur-3xl" />

            <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                    {/* Left: Headline & Configurable Contact Info */}
                    <div className="lg:col-span-5">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#102B46]/8 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[#1769AA]">
                            Project Enquiry
                        </span>
                        <h2 className="mt-4 font-display text-3xl font-extrabold uppercase leading-[1.02] tracking-tight text-[#102B46] sm:text-5xl">
                            LET&apos;S BUILD SOMETHING THAT LASTS.
                        </h2>
                        <p className="mt-5 text-base leading-relaxed text-[#425466]">
                            Connect with PRV Spun Pipe for product specifications, civil &amp; highway culvert supply,
                            and project logistics across Tamil Nadu, Andhra Pradesh, Kerala, and Karnataka.
                        </p>

                        <div className="mt-8 space-y-4">
                            <div className="flex items-start gap-4 rounded-2xl border border-[#102B46]/10 bg-white p-5 shadow-sm">
                                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F07828]" />
                                <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-[#1769AA]">
                                        Service Region &amp; Plant Office
                                    </div>
                                    <div className="mt-1 text-sm font-semibold text-[#102B46]">
                                        {SITE_CONFIG.contact.regionLabel}
                                    </div>
                                    <div className="mt-0.5 text-xs text-[#617182]">{SITE_CONFIG.contact.address}</div>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 rounded-2xl border border-[#102B46]/10 bg-white p-5 shadow-sm">
                                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F07828]" />
                                <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-[#1769AA]">Phone</div>
                                    <div className="mt-1 text-sm font-medium text-[#425466]">
                                        {SITE_CONFIG.contact.phone}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 rounded-2xl border border-[#102B46]/10 bg-white p-5 shadow-sm">
                                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#F07828]" />
                                <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-[#1769AA]">Email</div>
                                    <div className="mt-1 text-sm font-medium text-[#425466]">
                                        {SITE_CONFIG.contact.email}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right: Validated Enquiry Form */}
                    <div className="lg:col-span-7">
                        <div className="rounded-3xl border border-[#102B46]/12 bg-white p-7 shadow-[0_24px_65px_rgba(16,43,70,0.1)] sm:p-10">
                            {submitted ? (
                                <div className="flex flex-col items-center py-12 text-center">
                                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1769AA]/12 text-[#1769AA]">
                                        <CheckCircle2 className="h-9 w-9" />
                                    </div>
                                    <h3 className="mt-5 font-display text-2xl font-extrabold text-[#102B46]">
                                        Enquiry Captured Successfully
                                    </h3>
                                    <p className="mt-2 max-w-md text-sm leading-relaxed text-[#4f6070]">
                                        Thank you, <span className="font-bold text-[#102B46]">{form.fullName}</span>. Your
                                        enquiry for <span className="font-bold text-[#F07828]">{form.product}</span> at{' '}
                                        <span className="font-bold text-[#102B46]">{form.location}</span> is ready to route to
                                        your configured PRV Spun Pipe backend endpoint.
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSubmitted(false);
                                            setForm(INITIAL_FORM);
                                        }}
                                        className="mt-7 rounded-full bg-[#102B46] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#F07828]"
                                    >
                                        Submit Another Enquiry
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#102B46]">
                                            Full Name *
                                        </label>
                                        <input
                                            type="text"
                                            value={form.fullName}
                                            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                                            placeholder="Your full name"
                                            className="w-full rounded-xl border border-[#102B46]/18 bg-[#F7F8FA] px-4 py-3 text-sm text-[#102B46] outline-none transition focus:border-[#1769AA] focus:bg-white"
                                        />
                                        {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#102B46]">
                                            Company Name
                                        </label>
                                        <input
                                            type="text"
                                            value={form.companyName}
                                            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                                            placeholder="Organisation or contractor name"
                                            className="w-full rounded-xl border border-[#102B46]/18 bg-[#F7F8FA] px-4 py-3 text-sm text-[#102B46] outline-none transition focus:border-[#1769AA] focus:bg-white"
                                        />
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#102B46]">
                                            Phone Number *
                                        </label>
                                        <input
                                            type="tel"
                                            value={form.phone}
                                            onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                            placeholder="Contact number"
                                            className="w-full rounded-xl border border-[#102B46]/18 bg-[#F7F8FA] px-4 py-3 text-sm text-[#102B46] outline-none transition focus:border-[#1769AA] focus:bg-white"
                                        />
                                        {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#102B46]">
                                            Email Address *
                                        </label>
                                        <input
                                            type="email"
                                            value={form.email}
                                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                                            placeholder="name@company.com"
                                            className="w-full rounded-xl border border-[#102B46]/18 bg-[#F7F8FA] px-4 py-3 text-sm text-[#102B46] outline-none transition focus:border-[#1769AA] focus:bg-white"
                                        />
                                        {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#102B46]">
                                            Product Interested In
                                        </label>
                                        <select
                                            value={form.product}
                                            onChange={(e) => setForm({ ...form, product: e.target.value })}
                                            className="w-full rounded-xl border border-[#102B46]/18 bg-[#F7F8FA] px-4 py-3 text-sm text-[#102B46] outline-none transition focus:border-[#1769AA] focus:bg-white"
                                        >
                                            {PRODUCTS.map((p) => (
                                                <option key={p.id} value={p.name}>
                                                    {p.name}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div>
                                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#102B46]">
                                            Project Location *
                                        </label>
                                        <input
                                            type="text"
                                            value={form.location}
                                            onChange={(e) => setForm({ ...form, location: e.target.value })}
                                            placeholder="District / State (TN, AP, KL, KA)"
                                            className="w-full rounded-xl border border-[#102B46]/18 bg-[#F7F8FA] px-4 py-3 text-sm text-[#102B46] outline-none transition focus:border-[#1769AA] focus:bg-white"
                                        />
                                        {errors.location && <p className="mt-1 text-xs text-red-600">{errors.location}</p>}
                                    </div>

                                    <div className="sm:col-span-2">
                                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#102B46]">
                                            Message *
                                        </label>
                                        <textarea
                                            rows={4}
                                            value={form.message}
                                            onChange={(e) => setForm({ ...form, message: e.target.value })}
                                            placeholder="Specify required pipe diameters, quantities, load class, or delivery schedule..."
                                            className="w-full rounded-xl border border-[#102B46]/18 bg-[#F7F8FA] px-4 py-3 text-sm text-[#102B46] outline-none transition focus:border-[#1769AA] focus:bg-white"
                                        />
                                        {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                                    </div>

                                    <div className="sm:col-span-2">
                                        <button
                                            type="submit"
                                            data-magnetic="true"
                                            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#102B46] via-[#1769AA] to-[#F07828] px-8 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[#F07828]/30 sm:w-auto"
                                        >
                                            <Send className="h-4 w-4" />
                                            <span>Send Project Enquiry</span>
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
