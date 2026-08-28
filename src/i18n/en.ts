import type { vi } from "./vi";

export type TranslationType = typeof vi;

export const en: TranslationType = {
  // Navigation & Common
  nav: {
    home: "Home",
    services: "Services",
    pricing: "Pricing",
    gallery: "Gallery",
    offers: "Offers",
    hotBadge: "HOT",
    viewSchedule: "View Schedule",
    patientProfile: "Patient Portal",
    viewProfile: "View Profile",
    logout: "Sign Out",
    brandSubtitle: "Boutique Aesthetic Dental Spa",
    language: "Language",
  },

  // Hero Section
  hero: {
    badge: "INTERNATIONAL BOUTIQUE AESTHETIC DENTISTRY",
    titleMain: "Crafting Timeless",
    titleHighlight: "Natural & Radiant Smiles",
    subtitle: "Experience soothing dental care in a 5-star spa atmosphere guided by leading Ph.D. specialists and advanced European 3D digital technology.",
    ctaBook: "Book VIP Appointment",
    ctaExplore: "Explore Services",
    statsSatisfaction: "Delighted Patients",
    statsExperience: "Years Experience",
    statsSpecialists: "Ph.D. & Master Specialists",
    floatingCardTitle: "3D iTero Lumina Scan",
    floatingCardDesc: "Preview your dream smile in 60s",
  },

  // About Section
  about: {
    badge: "ABOUT US",
    title: "The Dental Spa Philosophy",
    subtitle: "Where oral wellness becomes a serene journey of relaxation and natural beauty refinement.",
    p1: "SERENE Dental Spa was founded with a mission to redefine the dental experience in Vietnam: turning every appointment into a gentle, stress-free escape that feels like a luxury retreat.",
    p2: "We prioritize maximum natural tooth preservation, utilizing 100% pain-free digital workflows and premium biocompatible materials imported from Switzerland, Germany, and the USA.",
    feature1Title: "Refined Spa Atmosphere",
    feature1Desc: "Organic aromatherapy, sound therapy, and 5-star VIP private lounge suites.",
    feature2Title: "Elite Medical Expertise",
    feature2Desc: "100% doctors graduated from top Medical Universities with advanced training in France and the USA.",
    feature3Title: "Maximum Preservation",
    feature3Desc: "Minimally invasive techniques protecting natural enamel and dental pulp integrity.",
  },

  // Services Section
  services: {
    badge: "SIGNATURE SERVICES",
    title: "Comprehensive Dental Solutions",
    subtitle: "Combining digital precision and artistry for a captivating, lifelong healthy smile.",
    learnMore: "Learn More",
    viewAllServices: "View Full Service Menu",
    items: {
      veneer: {
        title: "Non-Prep Porcelain Veneers",
        desc: "Preserving 100% natural tooth structure with ultra-thin 0.2mm Emax / Lisi porcelain from Germany.",
      },
      invisalign: {
        title: "Invisalign Clear Aligners",
        desc: "US-patented transparent aligners, fully removable with 3D ClinCheck outcome visualization.",
      },
      implant: {
        title: "Swiss Dental Implants",
        desc: "Painless tooth restoration with rapid osseointegration using world-renowned Straumann Swiss fixtures.",
      },
      whitening: {
        title: "Luxury Laser Whitening",
        desc: "Brighten 3-5 shades in just 45 minutes with zero sensitivity using cold laser & enamel mineral therapy.",
      },
      cleaning: {
        title: "Ultrasonic Dental Spa Cleaning",
        desc: "Gentle Piezotome ultrasonic calculus removal, fine diamond polishing, and relaxing gum acupressure.",
      },
      gum: {
        title: "Periodontal Care & Esthetics",
        desc: "Gum contouring aesthetics and definitive periodontal healing powered by Biolase Laser.",
      },
    },
  },

  // Technology Section
  tech: {
    badge: "CUTTING-EDGE TECH",
    title: "Digital Dental Ecosystem",
    subtitle: "100% imported state-of-the-art diagnostic and surgical equipment from Switzerland, Germany, and the USA.",
    item1Title: "iTero Lumina 3D Scanner",
    item1Desc: "Instant digital optical impression with zero messy putty, achieving micron-level accuracy.",
    item2Title: "3D Cone Beam CT Scan",
    item2Desc: "Ultra-low-radiation 3D jaw bone mapping for precise surgical implant planning.",
    item3Title: "Piezotome Ultrasonic Surgery",
    item3Desc: "Selective bone frequency technology sparing soft tissues for rapid, painless healing.",
    item4Title: "Melag (Germany) Sterilization",
    item4Desc: "8-step closed-circuit autoclave sterilization with individualized sterile instrument kits.",
  },

  // Doctors Section
  doctors: {
    badge: "CLINICAL FACULTY",
    title: "Chief Doctors & Clinical Specialists",
    subtitle: "Bringing together Vietnam's leading aesthetic dentistry experts with supreme ethics and artistry.",
    dr1Name: "Dr. Nguyen Minh Duc, Ph.D.",
    dr1Title: "Clinical Director of SERENE",
    dr1Spec: "Invisalign Diamond Orthodontist & Occlusal Specialist",
    dr2Name: "Dr. Le Hoang Yen, M.Sc.",
    dr2Title: "Head of Aesthetic Dentistry",
    dr2Spec: "Porcelain Veneer Specialist & Digital Smile Designer (DSD)",
    dr3Name: "Dr. Tran Dinh Tuyen, Ph.D.",
    dr3Title: "Head of Implant Surgery",
    dr3Spec: "Swiss Dental Implantologist & Bone Graft Specialist",
  },

  // Testimonials Section
  testimonials: {
    badge: "PATIENT EXPERIENCES",
    title: "Words Behind The Smiles",
    subtitle: "Over 15,000 satisfied clients have chosen SERENE Dental Spa to transform their smiles.",
    review1Text: "The clinic smells wonderful like a resort! Dr. Yen made my porcelain veneers so gentle and the color looks completely natural.",
    review1Author: "Model & Actress Mai Anh",
    review2Text: "Doing Invisalign here is wonderfully pleasant. Every visit includes a soothing head massage and clear 3D progress reviews.",
    review2Author: "Entrepreneur Hoang Nam",
    review3Text: "I was terrified of pain, but my implant procedure at SERENE was completely painless. The doctors are exceptionally caring.",
    review3Author: "Mrs. Thu Trang (Australian Expat)",
  },

  // FAQ Section
  faq: {
    badge: "MEDICAL FAQ",
    title: "Frequently Asked Questions",
    subtitle: "Common inquiries regarding clinical procedures and treatment excellence at SERENE.",
    q1: "Do porcelain veneers require heavy tooth reduction?",
    a1: "At SERENE, we utilize non-prep ultra-thin veneers (or micro-surface preparation of just 0.1 - 0.2mm), preserving 100% of your dental pulp and natural tooth structure intact.",
    q2: "Is dental implant surgery painful and time-consuming?",
    a2: "With 3D surgical guide navigation and ultrasonic precision, fixture placement takes only ~15 minutes per tooth, ensuring complete comfort and rapid recovery.",
    q3: "Does SERENE provide 0% interest installment plans?",
    a3: "Yes. We partner with over 25 reputable international banks to offer flexible 0% interest financing terms from 3 to 24 months for all aesthetic services.",
  },

  // Booking Section
  booking: {
    badge: "EASY SCHEDULING",
    title: "Reserve Your VIP Consultation",
    subtitle: "Submit your details below to receive priority appointment booking from our clinical concierge.",
    fullName: "Your Full Name *",
    phone: "Phone Number / WhatsApp *",
    service: "Service of Interest *",
    branch: "SERENE Clinic Location *",
    branchHn: "12B Trang Tien, Hoan Kiem, Hanoi",
    branchHcm: "88 Nguyen Hue, District 1, HCMC",
    preferredDate: "Preferred Appointment Date",
    notes: "Optional notes regarding your dental concern",
    submitBtn: "Confirm VIP Booking",
    submitting: "Submitting request...",
    successTitle: "Appointment Reserved!",
    successDesc: "Our clinical concierge will contact you within 15 minutes to confirm your VIP reservation.",
  },

  // Pricing Page
  pricing: {
    badge: "TRANSPARENT & CLEAR",
    title: "Official Clinical Price Menu",
    subtitle: "Guaranteed no hidden fees with genuine worldwide warranties from Switzerland, Germany, and the USA.",
    categoryVeneer: "Porcelain Veneers & Crowns",
    categoryInvisalign: "Clear Aligners & Orthodontics",
    categoryImplant: "Medical-Grade Dental Implants",
    categorySpa: "Dental Spa, Whitening & Periodontics",
    serviceCol: "Service / Material",
    originCol: "Origin & Warranty",
    priceCol: "Official Price",
    warrantyTag: "Warranty",
    installmentNotice: "0% interest financing available via credit cards from 25+ partner banks.",
  },

  // Gallery Page
  gallery: {
    badge: "TRANSFORMATION STORIES",
    title: "Smile Gallery & Clinical Cases",
    subtitle: "Witness stunning smile transformations achieved by our patients at SERENE.",
    filterAll: "All Cases",
    filterVeneer: "Porcelain Veneers",
    filterInvisalign: "Clear Aligners",
    filterImplant: "Dental Implants",
    filterWhitening: "Teeth Whitening",
    beforeText: "Before Treatment",
    afterText: "After Treatment",
  },

  // Offers Page
  offers: {
    badge: "MONTHLY SPECIAL OFFERS",
    title: "Exclusive Privileges For You",
    subtitle: "Unlock your dream smile with exclusive subsidy packages sponsored by SERENE and global dental partners.",
    claimBtn: "Claim This Offer",
    validUntil: "Valid until:",
    termsNotice: "Limited VIP slots available daily to guarantee 5-star personalized hospitality.",
  },

  // Footer
  footer: {
    slogan: "SERENE Dental Spa – Where the artistry of smile design harmonizes with a genuine 5-star spa sanctuary.",
    workingHours: "Working Hours:",
    hoursDetail: "08:30 - 20:00 (All week, including Sundays)",
    hnAddress: "Hanoi Clinic: 12B Trang Tien, Hoan Kiem, Hanoi",
    hcmAddress: "HCMC Clinic: 88 Nguyen Hue, Ben Nghe, District 1, HCMC",
    hotline: "VIP Hotline: 1900 8989",
    email: "Email: contact@serenedental.vn",
    quickLinks: "Quick Navigation",
    services: "Signature Treatments",
    copyright: "© 2026 SERENE Dental Spa. All Rights Reserved.",
  },
};
