import SplashScreen from "@/components/SplashScreen";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import Work from "@/components/Work";
import VideoShowcase from "@/components/VideoShowcase";
import Reviews from "@/components/Reviews";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { business, serviceArea, reviews } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LandscapingBusiness",
  name: business.name,
  description:
    "Faith-driven, family-owned lawn care and landscaping serving Wichita Falls, TX and surrounding areas.",
  telephone: business.phoneDisplay,
  email: business.email,
  areaServed: serviceArea.map((t) => ({ "@type": "City", name: `${t}, TX` })),
  address: {
    "@type": "PostalAddress",
    addressLocality: business.city,
    addressRegion: business.state,
    addressCountry: "US",
  },
  slogan: business.tagline,
  founder: business.owners.map((name) => ({ "@type": "Person", name })),
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: String(reviews.length),
    bestRating: "5",
  },
  priceRange: "$$",
  knowsAbout: [
    "Lawn Mowing",
    "Landscaping",
    "Sod Installation",
    "Mulch",
    "Leaf Removal",
    "Yard Cleanup",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SplashScreen />
      <Header />
      <main className="pb-14 sm:pb-0">
        <Hero />
        <TrustBar />
        <Services />
        <Work />
        <VideoShowcase />
        <Reviews />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
