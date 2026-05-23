"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureHoverPattern from '@/components/sections/feature/featureHoverPattern/FeatureHoverPattern';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { Award, CheckCircle, Shield, Sparkles, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLarge"
        background="floatingGradient"
        cardStyle="solid"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "About",
          id: "about",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Collection",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Aura Luxury"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitDualMedia
      background={{
        variant: "gradient-bars",
      }}
      title="Timeless Elegance, Redefined"
      description="Experience the pinnacle of craftsmanship and design. Our curated collections are designed for those who appreciate the finer things in life."
      tag="The Gold Standard"
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-rich-woman-indoors-with-book_23-2149548507.jpg",
          imageAlt: "Luxury interior",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/natural-self-care-products-arrangement_23-2148981016.jpg",
          imageAlt: "Craftsmanship detail",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/fashionable-young-caucasian-woman-black-glasses-clothes-looks-camera-sitting-indoors-with-glass-booze-stylish-lady-having-good-time_197531-32097.jpg",
          imageAlt: "Fashionable young caucasian woman in black glasses and clothes",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-rich-woman-indoors-with-book_23-2149548505.jpg",
          imageAlt: "Portrait of rich woman indoors with book",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/tired-exhausted-woman-sitting-black-couch-putting-magazine-head-slender-model-wearing-black-elegant-overall-concept-vogue-fashion-industry_132075-12029.jpg",
          imageAlt: "Slender model wearing in black elegant overall",
        },
      ]}
      mediaAnimation="slide-up"
      rating={5}
      ratingText="Rated 5 stars by connoisseurs"
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Our Legacy"
      title="Crafting Excellence"
      description="We believe in beauty that withstands the test of time."
      subdescription="Every item in our collection is crafted with passion and precision."
      imageSrc="http://img.b2bpic.net/free-photo/3d-dice-with-cloth_23-2151110405.jpg"
      mediaAnimation="blur-reveal"
      icon={Award}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureHoverPattern
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          icon: Sparkles,
          title: "Artisan Craft",
          description: "Hand-made mastery.",
        },
        {
          icon: Shield,
          title: "Lasting Value",
          description: "Built for permanence.",
        },
        {
          icon: Award,
          title: "Global Legacy",
          description: "Recognized for quality.",
        },
      ]}
      title="Unparalleled Quality"
      description="Excellence is in the details."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Signature Handbag",
          price: "$1,200",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-leather-with-thread_23-2148739388.jpg",
        },
        {
          id: "p2",
          name: "Chronograph Watch",
          price: "$3,500",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-engraving-art-tools_23-2149186750.jpg",
        },
        {
          id: "p3",
          name: "Crystal Vase",
          price: "$850",
          imageSrc: "http://img.b2bpic.net/free-photo/living-room-with-fireplace-large-painting-wall_123827-23876.jpg",
        },
        {
          id: "p4",
          name: "Silk Scarf",
          price: "$300",
          imageSrc: "http://img.b2bpic.net/free-photo/student-with-goth-style-school_23-2150576841.jpg",
        },
        {
          id: "p5",
          name: "Signature Parfum",
          price: "$250",
          imageSrc: "http://img.b2bpic.net/free-photo/spring-marketing-sales_23-2151949777.jpg",
        },
        {
          id: "p6",
          name: "Leather Wallet",
          price: "$400",
          imageSrc: "http://img.b2bpic.net/free-photo/rising-cost-living-concern-concept_23-2151735427.jpg",
        },
      ]}
      title="Our Collection"
      description="Select from our signature items."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "10k+",
          title: "Happy Clients",
          description: "Worldwide",
          icon: Star,
        },
        {
          id: "m2",
          value: "25+",
          title: "Years Experience",
          description: "History",
          icon: Award,
        },
        {
          id: "m3",
          value: "100%",
          title: "Satisfaction",
          description: "Guaranteed",
          icon: CheckCircle,
        },
      ]}
      title="By The Numbers"
      description="Our success is defined by customer delight."
    />
  </div>

  <div id="testimonial" data-section="testimonial">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Alice V.",
          role: "Collector",
          company: "FineArts",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/handshake-with-smiling-businessman_23-2147708181.jpg",
        },
        {
          id: "t2",
          name: "Mark D.",
          role: "Investor",
          company: "Holdings",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/successful-senior-businessman-standing-window_1262-3120.jpg",
        },
        {
          id: "t3",
          name: "Sarah L.",
          role: "Designer",
          company: "Studio",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-african-american-woman-drawing-canvas-workshop-space-close-up-art-pencils-table-used-by-black-young-artist-sitting-wheelchair-creating-masterpiece_482257-33993.jpg",
        },
        {
          id: "t4",
          name: "John K.",
          role: "Entrepreneur",
          company: "TechGroup",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/blonde-girl-with-cigar-stands-street_8353-1575.jpg",
        },
        {
          id: "t5",
          name: "Elena P.",
          role: "Director",
          company: "GlobalArt",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-talking-phone_23-2148899711.jpg",
        },
      ]}
      kpiItems={[
        {
          value: "99%",
          label: "Retention",
        },
        {
          value: "5k",
          label: "Projects",
        },
        {
          value: "1st",
          label: "Choice",
        },
      ]}
      title="Voices of Elegance"
      description="What our clients share."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "What is the return policy?",
          content: "30-day returns.",
        },
        {
          id: "f2",
          title: "How is shipping handled?",
          content: "Insured premium shipping.",
        },
        {
          id: "f3",
          title: "Do you offer warranties?",
          content: "Lifetime coverage.",
        },
      ]}
      title="Frequently Asked"
      description="Answers to your inquiries."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Shop",
              href: "/shop",
            },
            {
              label: "About",
              href: "#about",
            },
          ],
        },
        {
          items: [
            {
              label: "Contact",
              href: "/contact",
            },
            {
              label: "Legal",
              href: "#",
            },
          ],
        },
      ]}
      logoText="Aura"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
