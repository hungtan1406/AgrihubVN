import { Dictionary } from '../types';
import { COMPANY_CONFIG } from '@/lib/config/company';

export const en: Dictionary = {
  common: {
    brandName: 'Agrihub Vietnam',
    tagline: 'Growing Value Together - From Vietnamese Farms to Global Markets',
    requestQuote: 'Request B2B Quote',
    requestSample: 'Request Free Sample',
    downloadProfile: 'Download Company Profile',
    learnMore: 'Learn More',
    contactUs: 'Contact Sales',
    viewDetails: 'View Details',
    backToHome: 'Back to Home',
    placeholderNotice:
      '[DATA PENDING: Detailed metrics and specifications being finalized]',
    targetCustomer: 'Target B2B Audience',
    selectLanguage: 'Select Language',
  },
  nav: {
    home: 'Home',
    aboutUs: 'About Us',
    products: 'Products',
    news: 'News',
    distributionPartners: 'Distribution Partners',
    contact: 'Contact',
    requestQuoteBtn: 'Request Quote',
    ingredients: 'Ingredients Showcase',
    oemOdm: 'OEM/ODM Processing',
    supplyChain: 'Supply & Facilities',
    events: 'Events & Expos',
    qualityCertifications: 'Quality & Certificates',
    globalPresence: 'Global Reach & Events',
    toggleMenuLabel: 'Toggle navigation menu',
    primaryNavLabel: 'Primary navigation',
    mobileNavLabel: 'Mobile navigation',
  },
  footer: {
    companyDescription:
      'Premier Vietnamese processor and exporter of industrial food ingredients (fruit powders, dried fruits, concentrated purees) for food & beverage manufacturers and global importers.',
    quickLinks: 'Quick Links',
    productsTitle: 'Core Ingredients',
    certificationsTitle: 'Certificates & Export',
    contactTitle: 'B2B Inquiries',
    addressLabel: `Headquarters: ${COMPANY_CONFIG.addresses.en.headquarters}`,
    factoryLabel: `Processing Facility: ${COMPANY_CONFIG.addresses.en.factory}`,
    emailLabel: `Email: ${COMPANY_CONFIG.email}`,
    hotlineLabel: `Direct Line / WhatsApp: ${COMPANY_CONFIG.phoneDisplay}`,
    rightsReserved: 'All rights reserved.',
    disclaimer:
      'Operating strictly under Incoterms 2020 international trade rules.',
  },
  pages: {
    home: {
      title:
        'Agrihub Vietnam - Industrial Fruit Powder & Processed Ingredient Supplier',
      metaDescription:
        'Reliable Vietnamese exporter of high-grade fruit powders, dried fruits, and concentrated juices for industrial F&B manufacturers worldwide.',
      heroTitle: 'Industrial Food Ingredients & Fruit Powders from Vietnam',
      heroSubtitle:
        'Consistent supply of high-grade Fruit Powders, Dried Fruits, and Purees certified for global F&B manufacturers and importers.',
      primaryCta: 'Request Quote & Sample Kit',
      secondaryCta: 'Download Company Profile (PDF)',
      heroCtaSample: 'Request Free Sample',
      heroCtaQuote: 'Request Quotation',
      audienceBadge: 'B2B Tailored Solutions',
      audienceTitle: 'Tailored Solutions for Industry Partners',
      audienceSubtitle:
        'Engineering supply pathways optimized for manufacturers, importers, brand owners, and distributors.',
      pillarsBadge: 'Solid Foundations',
      pillarsTitle: 'Three Pillars of Agrihub Capability',
      pillarsSubtitle:
        'Complete transparency from certified orchards to specialized plant processing and lab verification.',
      ingredientsBadge: 'Core Ingredients',
      ingredientsTitle: 'Export-Grade Industrial Ingredients Catalog',
      ingredientsSubtitle:
        'High-volume commercial supply with consistent seasonal specifications and clean labeling.',
      tabAll: 'All Ingredients',
      tabPowder: 'Fruit Powders',
      tabPuree: 'Purees & Concentrates',
      tabDried: 'Dried Fruits',
      tabFrozen: 'Frozen Fruits (IQF)',
      viewAllProducts: 'View All Products & Catalogue',
      oemBadge: 'Services At Agrihub',
      oemTitle: 'OEM/ODM & Technical R&D to Factory Specs',
      oemSubtitle:
        'Co-developing proprietary formulas, customized mesh/brix parameters, and private label packaging.',
      supplyBadge: 'Supply Chain & Plant',
      supplyTitle: 'Orchard Network & Industrial Dehydration Plant',
      supplySubtitle:
        'Integrating standardized agricultural cooperatives with modern drying technology for steady annual delivery.',
      qualityBadge: 'Quality Credentials',
      qualityTitle: 'International Safety Standards & Certifications',
      qualitySubtitle:
        'Rigorous batch-by-batch QA/QC testing, transparent COA reporting, and streamlined export customs dossiers.',
      globalBadge: 'Global Footprint',
      globalTitle: 'International Export Markets & Trade Shows',
      globalSubtitle:
        'Over a decade delivering processed Vietnamese agricultural treasures to discerning international markets.',
      featuredEventsBadge: 'Events & Expos',
      featuredEventsTitle: 'Featured Events',
      featuredEventsSubtitle:
        'Connect with Agrihub at premier international food expos, trade fairs, and global agricultural networking events.',
      viewAllEvents: 'View All Events →',
      featuredNewsBadge: 'News & Updates',
      featuredNewsTitle: 'Featured News',
      featuredNewsSubtitle:
        'Latest updates on company milestones, market insights, and industry news from Agrihub.',
      viewAllNews: 'View All News →',
      contactBadge: 'Direct Inquiries',
      contactTitle: 'Request Technical Quotation & Free Lab Samples',
      contactSubtitle:
        'Agrihub commercial export desk responds with full TDS specifications and price tiers within 24 business hours.',
    },
    products: {
      title: 'Processed Agricultural Ingredients Catalog',
      subtitle:
        'Supplying Freeze-Dried & Spray-Dried Fruit Powders, Dried Fruits, and Concentrated Purees engineered for food and beverage manufacturing.',
      targetAudience:
        'F&B Manufacturers (Coffee, Chocolate, Bakery, Confectionery, Beverages) & Global Importers',
      primaryCta: 'Request Quote & Free Lab Sample',
      searchPlaceholder: 'Search ingredient, spec, or application...',
      clearSearch: 'Clear search',
      emptyNotice: 'No matching ingredients found for your filter.',
      resetFilters: 'Reset Filters',
      showingRange: 'Showing {start}–{end} of {total} ingredients',
      paginationNavLabel: 'Products catalog pagination',
      prevPage: 'Previous',
      nextPage: 'Next',
      pageLabel: 'Page {page}',
    },
    productDetail: {
      title: 'Technical Data Sheet & Specifications (TDS / Spec)',
      subtitle:
        'Comprehensive breakdown of mesh size, moisture levels, brix values, F&B applications, and industrial packaging standards.',
      targetAudience:
        'R&D Teams, Quality Assurance (QA/QC) & Procurement Managers',
      primaryCta: 'Request Free Sample & Official TDS',
    },
    oemOdm: {
      title: 'OEM / ODM & Custom Formulation Services',
      subtitle:
        'Custom R&D formulation, fine-tuned mesh/brix parameters, and industrial private labeling built for commercial scalability.',
      targetAudience:
        'F&B Brands requiring private label, custom formulation & food service chains',
      primaryCta: 'Schedule R&D Technical Consultation',
    },
    supplyChain: {
      title: 'Supply Chain, Processing Plant & Sourcing',
      subtitle:
        'GAP-certified partner orchards across Vietnam integrated with state-of-the-art dehydration and milling facilities ensuring year-round supply stability.',
      targetAudience:
        'Large-scale F&B Manufacturers & High-volume International Importers',
      primaryCta: 'Download Supply & Facility Dossier',
    },
    qualityCertifications: {
      title: 'Quality Management & International Certifications',
      subtitle:
        'Strict batch-by-batch microbiological and heavy metal lab testing, traceable origin documentation, and international export certifications.',
      targetAudience:
        'Quality Assurance (QA/QC) Officers & Regulatory Compliance Buyers',
      primaryCta: 'Request Full Certification Pack & Sample COA',
    },
    globalPresence: {
      title: 'Global Export Footprint & Trade Exhibitions',
      subtitle:
        '10+ years exporting to the UAE, Bulgaria, Cambodia, and China. Regular exhibitor at Saudi Food Show, WorldFood Moscow, Vietnam Foodexpo, Food Africa 2025.',
      targetAudience:
        'Global Importers & Regional Distributors (Middle East, Europe, Africa, Asia)',
      primaryCta: 'Book Trade Show Meeting / Contact Export Desk',
    },
    distributionPartners: {
      title: 'Domestic Distributor & Wholesale Network',
      subtitle:
        'Competitive wholesale tiers, dedicated inventory buffers, and marketing support for domestic ingredient distributors in Vietnam.',
      targetAudience:
        'Domestic Ingredient Wholesalers & Regional B2B Distributors',
      primaryCta: 'Apply for Dealership & Receive Wholesale Sheet',
    },
    aboutUs: {
      title: 'About Agrihub Vietnam',
      subtitle:
        'Over a decade bridging Vietnamese agricultural treasures with international manufacturing supply chains, growing value together.',
      targetAudience:
        'All B2B partners seeking corporate background, verified history, and core values',
      primaryCta: 'Initiate Long-term Partnership',
    },
    contact: {
      title: 'Contact & B2B Quotation',
      subtitle:
        'Submit requests for lab samples, bulk quote requests, or OEM project briefs. Our export team responds within 24 business hours.',
      targetAudience:
        'All B2B inquiries for ingredient sourcing, OEM partnerships, and sample orders',
      primaryCta: 'Submit Commercial Inquiry',
    },
  },
  news: {
    metaTitle: 'News & Events | Agrihub Vietnam',
    metaDescription:
      "Latest news, international trade show events and announcements from Agrihub – Vietnam's leading processed agricultural ingredient exporter.",
    pageTitle: 'News & Events',
    pageSubtitle:
      'Updates on our activities, international exhibitions and latest news from Agrihub',
    filterAll: 'All',
    filterFeatured: 'Featured',
    filterNews: 'News',
    filterEvents: 'Events',
    filterAnnouncements: 'Announcements',
    readMore: 'Read More',
    backToNews: 'Back to News',
    eventDateLabel: 'Event Date',
    eventLocationLabel: 'Location',
    externalLinkLabel: 'View Official Page',
    noPostsFound: 'No posts found in this category.',
    ctaTitle: 'Interested in Agrihub Products?',
    ctaSubtitle: 'Contact us for a quote and free samples.',
    ctaButton: 'Contact Us',
  },
};
