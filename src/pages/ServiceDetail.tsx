import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/supabase';
import { Loader2, ArrowLeft, CheckCircle2, Phone, Mail, MapPin, Clock, Users, IndianRupee, Sparkles, X, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/use-toast';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ModernButton } from '@/components/ui/ModernButton';
import { motion } from 'framer-motion';

interface ServiceData {
    id: string;
    title: string;
    tagline: string;
    description: string;
    price: number;
    duration: string;
    group_size: string;
    images: string[];
    overview: any;
    highlights: string[];
    itinerary: any[];
    inclusions: any;
    pricing_details: any;
}

const ServiceDetail = () => {
    const { slug } = useParams<{ slug: string }>();
    const [service, setService] = useState<ServiceData | null>(null);
    const [loading, setLoading] = useState(true);
    const [enquiryLoading, setEnquiryLoading] = useState(false);

    // Form State
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        async function fetchService() {
            if (!slug) return;
            setLoading(true);
            const { data, error } = await supabase
                .from('tours')
                .select('*')
                .eq('slug', slug)
                .eq('tour_type', 'Service')
                .eq('is_active', true)
                .single();

            if (error) {
                console.error("Error fetching service:", error);
            } else {
                setService(data as ServiceData);
            }
            setLoading(false);
        }
        fetchService();
    }, [slug]);

    const handleEnquirySubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setEnquiryLoading(true);

        const { error } = await supabase.from('enquiries').insert({
            tour_id: service?.id,
            customer_name: name,
            email,
            phone,
            message,
            status: 'new'
        });

        setEnquiryLoading(false);

        if (error) {
            toast({
                title: "Error sending enquiry",
                description: "Please try again later.",
                variant: "destructive"
            });
        } else {
            toast({
                title: "Enquiry Sent!",
                description: "We will get back to you shortly.",
            });
            setName("");
            setPhone("");
            setEmail("");
            setMessage("");
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-gray-50">
                <Loader2 className="h-12 w-12 animate-spin text-[#006BDD]" />
            </div>
        );
    }

    if (!service) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-blue-50 to-gray-50">
                <h1 className="text-3xl font-bold text-gray-800">Service Not Found</h1>
                <p className="text-gray-600">The service you're looking for doesn't exist or has been removed.</p>
                <Link to="/" className="text-[#006BDD] hover:underline flex items-center gap-2 font-medium">
                    <ArrowLeft className="h-4 w-4" /> Back to Home
                </Link>
            </div>
        );
    }

    const { overview, highlights: rawHighlights, itinerary, inclusions, pricing_details } = service;
    const highlights = (rawHighlights || []).filter(h => !h.startsWith('http'));

    let overviewObj = overview;
    if (typeof overview === 'string') {
        try {
            overviewObj = JSON.parse(overview);
        } catch (e) {
            console.error("Failed to parse overview string:", e);
        }
    }

    const faqs = overviewObj?.faqs || [];
    const testimonials = overviewObj?.testimonials || [];

    return (
        <div className="min-h-screen flex flex-col  bg-[#F5F5F5]">
            <Header />

            {/* Modern Immersive Hero Section */}
            <div className="relative h-[70vh] md:h-[75vh] w-full overflow-hidden">
                {/* Full Width Image */}
                <motion.img
                    initial={{ scale: 1.15 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    src={service.images?.[0] || "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800"}
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Advanced Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/30 to-transparent z-10" />


                {/* Content Container */}
                <div className="relative z-20 h-full w-full px-4 md:px-16 flex flex-col justify-end pb-12 md:pb-20">
                    <div className="max-w-5xl">
                        {/* Breadcrumbs */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="flex items-center gap-2 text-xs md:text-sm text-white/70 mb-12 font-medium"
                        >
                            <Link to="/" className="hover:text-white transition-colors">Home</Link>
                            <span className="text-white/30">/</span>
                            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
                            <span className="text-white/30">/</span>
                            <span className="text-white">{service.title}</span>
                        </motion.div>

                        <motion.div
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                        >
                            <Badge className="mb-6 bg-white/20 backdrop-blur-md text-white border-white/20 px-4 py-1.5 rounded-full font-medium">
                                <Sparkles className="h-4 w-4 mr-2" /> Premium Travel Service
                            </Badge>
                            <h1 className="text-5xl md:text-4xl lg:text-6xl font-medium text-white mb-6 leading-none tracking-tight">
                                {service.title}
                            </h1>
                            <p className="text-base md:text-base text-white/90 font-light max-w-2xl leading-relaxed mb-10 drop-shadow-md">
                                {service.tagline}
                            </p>
                        </motion.div>

                        {/* Integrated Info Cards */}
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.7 }}
                            className="flex flex-wrap gap-4 md:gap-8"
                        >
                            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-xl min-w-[160px]">
                                <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                                    <IndianRupee className="h-5 w-5 text-white" />
                                </div>
                                <div>
                                    <div className="text-[10px] text-white/50 uppercase font-bold tracking-wider">Starting From</div>
                                    <div className="text-lg font-bold text-white">₹{service.price.toLocaleString('en-IN')}</div>
                                </div>
                            </div>

                            {service.duration && (
                                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-xl min-w-[160px]">
                                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                                        <Clock className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <div className="text-[10px] text-white/50 uppercase font-bold tracking-wider">Duration</div>
                                        <div className="text-lg font-bold text-white">{service.duration}</div>
                                    </div>
                                </div>
                            )}

                            {service.group_size && (
                                <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-xl min-w-[160px]">
                                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                                        <Users className="h-5 w-5 text-white" />
                                    </div>
                                    <div>
                                        <div className="text-[10px] text-white/50 uppercase font-bold tracking-wider">Group Size</div>
                                        <div className="text-lg font-bold text-white">{service.group_size}</div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Scrolling Indicator / CTA Overlay */}
            <div className="absolute bottom-10 right-10 z-30 hidden lg:block ">
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="flex flex-col items-center gap-2"
                >
                    <div className="w-[1px] h-12 bg-gradient-to-t from-white to-transparent" />
                    <span className="text-[10px] text-white/50 uppercase tracking-widest font-bold rotate-90 origin-left mt-4">Scroll</span>
                </motion.div>
            </div>

            <main className="flex-grow w-full px-4 md:px-16 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">

                    {/* Left Content */}
                    <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="lg:col-span-2 space-y-6"
                    >

                        {/* Overview */}
                        <section className="bg-white rounded-xl p-6 md:p-8 border border-gray-100">
                            <h2 className="text-3xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                                <div className="h-1 w-12 bg-[#006BDD] rounded-full" />
                                Overview
                            </h2>
                            <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">
                                {service.description || overview?.whatIsIt}
                            </p>
                        </section>

                        {/* Highlights */}
                        {highlights && highlights.length > 0 && (
                            <section className="bg-white rounded-xl p-6 md:p-8 border border-gray-200">
                                <h2 className="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-2">
                                    <div className="h-1 w-12 bg-[#006BDD] rounded-full" />
                                    Key Benefits
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {highlights.map((h, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ scale: 0.9, opacity: 0 }}
                                            whileInView={{ scale: 1, opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1 }}
                                            className="flex items-start gap-4 p-5 bg-white rounded-xl border border-gray-100 transition-colors duration-300"
                                        >
                                            <div className="shrink-0 mt-1">
                                                <div className="h-5 w-5 rounded-full bg-[#006BDD]/5 flex items-center justify-center">
                                                    <CheckCircle2 className="h-3.5 w-3.5 text-[#006BDD]" />
                                                </div>
                                            </div>
                                            <span className="text-gray-700 leading-relaxed text-base font-medium">{h}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {/* Inclusions */}
                        {inclusions && (inclusions.included?.length > 0 || inclusions.notIncluded?.length > 0) && (
                            <section className="bg-white rounded-xl p-6 md:p-8 border border-gray-100">
                                <h2 className="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-2">
                                    <div className="h-1 w-12 bg-[#006BDD] rounded-full" />
                                    What's Included
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {inclusions.included && inclusions.included.length > 0 && (
                                        <div>
                                            <h3 className="font-semibold text-lg mb-4 text-green-700 flex items-center gap-2">
                                                <CheckCircle2 className="h-5 w-5" /> Included
                                            </h3>
                                            <ul className="space-y-4">
                                                {inclusions.included.map((item: string, i: number) => (
                                                    <li key={i} className="flex items-start gap-2 text-gray-700">
                                                        <CheckCircle2 className="h-4 w-4 text-green-600 mt-1 shrink-0" />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                    {inclusions.notIncluded && inclusions.notIncluded.length > 0 && (
                                        <div>
                                            <h3 className="font-semibold text-lg mb-4 text-red-700 flex items-center gap-2">
                                                <X className="h-5 w-5" /> Not Included
                                            </h3>
                                            <ul className="space-y-4">
                                                {inclusions.notIncluded.map((item: string, i: number) => (
                                                    <li key={i} className="flex items-start gap-2 text-gray-700">
                                                        <X className="h-4 w-4 text-red-600 mt-1 shrink-0" />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </section>
                        )}


                        {/* Pricing Details */}
                        {pricing_details?.explanation && (
                            <section className="bg-white rounded-xl p-6 md:p-8 border border-gray-100">
                                <h2 className="text-3xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                                    <div className="h-1 w-12 bg-[#006BDD] rounded-full" />
                                    Pricing Details
                                </h2>
                                <p className="text-gray-700 leading-relaxed mb-4">{pricing_details.explanation}</p>
                                {pricing_details.priceFactors && pricing_details.priceFactors.length > 0 && (
                                    <ul className="space-y-4">
                                        {pricing_details.priceFactors.map((factor: string, i: number) => (
                                            <li key={i} className="flex items-start gap-2 text-gray-700">
                                                <IndianRupee className="h-4 w-4 text-[#006BDD] mt-1 shrink-0" />
                                                <span>{factor}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </section>
                        )}

                        {/* FAQs */}
                        {faqs && faqs.length > 0 && (
                            <section className="bg-white rounded-xl p-6 md:p-8 border border-gray-100">
                                <h2 className="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-2">
                                    <div className="h-1 w-12 bg-[#006BDD] rounded-full" />
                                    Frequently Asked Questions
                                </h2>
                                <Accordion type="single" collapsible className="w-full space-y-3">
                                    {faqs.map((faq: any, i: number) => (
                                        <AccordionItem key={i} value={`item-${i}`} className="border border-gray-200 rounded-lg px-4 bg-white">
                                            <AccordionTrigger className="text-left font-semibold hover:text-[#006BDD]">
                                                {faq.question}
                                            </AccordionTrigger>
                                            <AccordionContent className="text-gray-600 leading-relaxed">
                                                {faq.answer}
                                            </AccordionContent>
                                        </AccordionItem>
                                    ))}
                                </Accordion>
                            </section>
                        )}

                        {/* Testimonials */}
                        {testimonials && testimonials.length > 0 && (
                            <section className="bg-white rounded-xl p-6 md:p-8 border border-gray-100">
                                <h2 className="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-2">
                                    <div className="h-1 w-12 bg-[#006BDD] rounded-full" />
                                    What Our Clients Say
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {testimonials.map((testimonial: any, i: number) => (
                                        <motion.div
                                            key={i}
                                            initial={{ scale: 0.95, opacity: 0 }}
                                            whileInView={{ scale: 1, opacity: 1 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1 }}
                                            className="bg-white p-6 rounded-xl border border-gray-100"
                                        >
                                            <div className="flex items-center gap-1 mb-3">
                                                {[...Array(5)].map((_, idx) => (
                                                    <Star key={idx} className={`h-4 w-4 ${idx < testimonial.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                                                ))}
                                            </div>
                                            <p className="text-gray-700 italic mb-4">"{testimonial.comment}"</p>
                                            <div className="flex items-center gap-3">
                                                <div className="h-10 w-10 rounded-full bg-gray-50 flex items-center justify-center text-[#006BDD] font-bold border border-gray-100">
                                                    {testimonial.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-gray-800">{testimonial.name}</p>
                                                    {testimonial.location && <p className="text-sm text-gray-500">{testimonial.location}</p>}
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </section>
                        )}

                    </motion.div>

                    {/* Right Sticky Sidebar (Enquiry Form) */}
                    <motion.div
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="lg:col-span-1"
                    >
                        <div className="sticky top-24 space-y-6">
                            <Card className="border border-gray-100 rounded-xl overflow-hidden bg-white shadow-none">
                                <div className="h-2 bg-[#006BDD]" />
                                <CardHeader className="pb-4">
                                    <CardTitle className="text-2xl text-center font-bold text-[#006BDD]">
                                        Enquire Now
                                    </CardTitle>
                                    <p className="text-center text-sm text-gray-500">
                                        Get detailed information about this service
                                    </p>
                                </CardHeader>
                                <CardContent>
                                    <form onSubmit={handleEnquirySubmit} className="space-y-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700">Name</label>
                                            <Input
                                                required
                                                placeholder="Your Name"
                                                value={name}
                                                onChange={e => setName(e.target.value)}
                                                className="border-gray-200 focus:border-[#006BDD]"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700">Phone</label>
                                            <Input
                                                required
                                                placeholder="+91 XXXXX XXXXX"
                                                type="tel"
                                                value={phone}
                                                onChange={e => setPhone(e.target.value)}
                                                className="border-gray-200 focus:border-[#006BDD]"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700">Email</label>
                                            <Input
                                                required
                                                placeholder="your@email.com"
                                                type="email"
                                                value={email}
                                                onChange={e => setEmail(e.target.value)}
                                                className="border-gray-200 focus:border-[#006BDD]"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700">Message</label>
                                            <Textarea
                                                placeholder="I am interested in..."
                                                value={message}
                                                onChange={e => setMessage(e.target.value)}
                                                className="border-gray-200 focus:border-[#006BDD] resize-none"
                                                rows={4}
                                            />
                                        </div>

                                        <ModernButton
                                            type="submit"
                                            className="w-full h-11 text-sm rounded-lg"
                                            size="sm"
                                            disabled={enquiryLoading}
                                        >
                                            {enquiryLoading ? (
                                                <>
                                                    <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Sending...
                                                </>
                                            ) : (
                                                "Send Enquiry"
                                            )}
                                        </ModernButton>

                                        <div className="pt-2 text-center">
                                            <p className="text-xs text-gray-500">
                                                ⚡ We usually respond within 1 - 3 hours
                                            </p>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>

                            {/* Contact Info Widget */}
                            <div className="bg-white p-6 rounded-xl">
                                <h3 className="font-bold text-lg mb-4 text-gray-800">Need Immediate Help?</h3>
                                <div className="space-y-4 text-sm">
                                    <a href="tel:+919876543210" className="flex items-center gap-3 text-gray-700 hover:text-[#006BDD] transition-colors group">
                                        <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-[#006BDD]/10 transition-colors">
                                            <Phone className="h-5 w-5 text-[#006BDD]" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-gray-500">Call Us</div>
                                            <div className="font-semibold">+91 98765 43210</div>
                                        </div>
                                    </a>
                                    <a href="mailto:support@journeyandpath.com" className="flex items-center gap-3 text-gray-700 hover:text-[#006BDD] transition-colors group">
                                        <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-[#006BDD]/10 transition-colors">
                                            <Mail className="h-5 w-5 text-[#006BDD]" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-gray-500">Email Us</div>
                                            <div className="font-semibold">support@journeyandpath.com</div>
                                        </div>
                                    </a>
                                    <div className="flex items-center gap-3 text-gray-700">
                                        <div className="h-10 w-10 rounded-full bg-blue-50 flex items-center justify-center">
                                            <MapPin className="h-5 w-5 text-[#006BDD]" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-gray-500">Visit Us</div>
                                            <div className="font-semibold">Vadapalani, India</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </main>

            <Footer />
        </div>
    );
};

export default ServiceDetail;
