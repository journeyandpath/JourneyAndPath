import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { TourPackage } from '@/data/packages';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TourHero from '@/components/tour-detail/TourHero';
import TourOverview from '@/components/tour-detail/TourOverview';
import TourHighlights from '@/components/tour-detail/TourHighlights';
import TourItinerary from '@/components/tour-detail/TourItinerary';
import TourInclusions from '@/components/tour-detail/TourInclusions';
import TourPricing from '@/components/tour-detail/TourPricing';
import TourInfo from '@/components/tour-detail/TourInfo';
import TourFAQ from '@/components/tour-detail/TourFAQ';
import TourReviews from '@/components/tour-detail/TourReviews';
import TourCTA from '@/components/tour-detail/TourCTA';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const TourDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [tourPackage, setTourPackage] = useState<TourPackage | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function fetchTour() {
      if (!slug) return;

      try {
        const { data, error } = await supabase
          .from('destinations')
          .select('*')
          .eq('slug', slug)
          .eq('is_active', true)
          .single();

        if (error || !data) {
          console.error('Error fetching tour:', error);
          setError(true);
          return;
        }

        // Map Supabase data to TourPackage interface
        const content = data.content as any;

        const mappedTour: TourPackage = {
          id: data.id,
          slug: data.slug,
          image: data.image,
          title: data.name,
          tagline: data.subtitle || content.overview?.whatMakesSpecial?.substring(0, 50) || 'Experience the journey',
          description: content.overview?.whatMakesSpecial || '',
          price: data.price.toString(),
          duration: data.duration || 'Flexible',
          bestTime: data.best_time || 'Year-round',
          groupSize: data.group_size || 'Flexible',
          rating: Number(data.rating) || 0,
          reviewCount: Number(data.review_count) || 0,
          tourType: content.overview?.travelStyle || 'Cultural',

          whatMakesSpecial: content.overview?.whatMakesSpecial || '',
          bestFor: content.overview?.bestFor || [],
          travelStyle: content.overview?.travelStyle || '',

          highlights: content.highlights || [],

          itinerary: content.itinerary || [],

          included: content.inclusions?.included || [],
          notIncluded: content.inclusions?.notIncluded || [],

          priceExplanation: content.pricing?.priceExplanation || '',
          priceFactors: content.pricing?.priceFactors || [],
          addOns: content.pricing?.addOns || [],

          visaInfo: content.importantInfo?.visaInfo || '',
          cancellationPolicy: content.importantInfo?.cancellationPolicy || '',
          paymentOptions: content.importantInfo?.paymentOptions || [],

          faqs: content.faqs || [],
          reviews: content.reviews || [],

          trustSignals: ['Verified Operator', 'Best Price Guarantee', '24/7 Support']
        };

        setTourPackage(mappedTour);
      } catch (err) {
        console.error('Unexpected error:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    fetchTour();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !tourPackage) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Package Not Found</h1>
          <p className="text-muted-foreground mb-6">The package you are looking for does not exist or has been removed.</p>
          <Link to="/" className="text-primary hover:underline flex items-center justify-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <TourHero tour={tourPackage} />
      <TourOverview tour={tourPackage} />
      <TourHighlights highlights={tourPackage.highlights} />
      <TourItinerary itinerary={tourPackage.itinerary} />
      <TourInclusions included={tourPackage.included} notIncluded={tourPackage.notIncluded} />
      <TourPricing tour={tourPackage} />
      <TourInfo tour={tourPackage} />
      <TourFAQ faqs={tourPackage.faqs} />
      <TourReviews tour={tourPackage} />
      <TourCTA tour={tourPackage} />
      <Footer />
    </div>
  );
};

export default TourDetail;