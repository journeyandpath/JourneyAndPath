import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPackageBySlug } from '@/data/packages';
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
import { ArrowLeft } from 'lucide-react';

const TourDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const tourPackage = slug ? getPackageBySlug(slug) : undefined;

  if (!tourPackage) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Package Not Found</h1>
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