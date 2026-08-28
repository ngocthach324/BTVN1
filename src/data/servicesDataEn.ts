import { ServiceDetail } from "@/types";

const baseServicesDataEn: Record<string, ServiceDetail> = {
  veneer: {
    id: "veneer",
    slug: "veneer",
    category: "Aesthetic Dentistry",
    title: "Non-Prep Porcelain Veneers",
    subtitle: "100% natural tooth preservation, Golden Ratio aesthetics",
    heroTagline: "The Pinnacle of Smile Artistry Preserving Biological Tooth Structure",
    shortDesc:
      "Ultra-thin 0.2mm high-grade German Emax/Lisi porcelain. Tailored smile contours matching facial aesthetics.",
    fullDesc:
      "Non-prep porcelain veneers at SERENE Dental Spa represent the gold standard in contemporary cosmetic dentistry. Unlike traditional crowns that require heavy enamel reduction, ultra-thin veneers only condition the outermost 0.2mm - 0.5mm enamel layer, completely preserving the dental pulp and eliminating any risk of postoperative sensitivity.",
    duration: "2 - 3 visits (3 - 5 days apart)",
    warranty: "15-Year Genuine Worldwide Warranty",
    heroImage: "/service_veneer.jpg",
    pricingTab: "veneer",
    galleryImages: [
      {
        url: "/service_veneer.jpg",
        title: "Natural Masterpiece Smile",
        desc: "Custom tooth anatomy and translucency harmonizing with natural skin tone and charisma.",
      },
      {
        url: "/service_gum.jpg",
        title: "3D Digital Smile Design (DSD)",
        desc: "Micron-level digital smile preview designed before artisan porcelain fabrication.",
      },
      {
        url: "/service_cleaning.jpg",
        title: "Sterile Spa-Grade Clinical Suite",
        desc: "Gentle, soothing dental care performed within an aromatherapy wellness sanctuary.",
      },
    ],
    keyBenefits: [
      {
        title: "100% Biological Tooth Preservation",
        desc: "Minimal micro-conditioning of outermost 0.2mm enamel with zero pulp trauma.",
        iconName: "ShieldCheck",
      },
      {
        title: "Natural Enamel Opalescence & Luster",
        desc: "German Emax Press glass ceramics replicating authentic dental translucency and mamelons.",
        iconName: "Sparkles",
      },
      {
        title: "Exceptional 500+ MPa Biaxial Strength",
        desc: "4 times stronger than natural enamel, allowing effortless, worry-free mastication.",
        iconName: "Award",
      },
      {
        title: "Permanent Stain-Proof Nano Glaze",
        desc: "Ultra-smooth nano-glazed surface preventing coffee, tea, or red wine discoloration.",
        iconName: "CheckCircle2",
      },
    ],
    clinicalSteps: [
      {
        step: 1,
        title: "Consultation & 3D Smile Design",
        desc: "Facial anthropometric photography, 3D iTero intraoral scan, and personalized smile design roadmap.",
        time: "Visit 1 (45 mins)",
      },
      {
        step: 2,
        title: "Direct Intraoral Mock-up Try-In",
        desc: "Test-drive the provisional aesthetic smile directly in your mouth to preview and approve aesthetics.",
        time: "Visit 1 (30 mins)",
      },
      {
        step: 3,
        title: "Artisan Lab Porcelain Layering",
        desc: "Master dental technicians hand-layer Emax porcelain powder to achieve subtle shade transitions.",
        time: "2 - 3 days in Lab",
      },
      {
        step: 4,
        title: "Precision Adhesive Bonding",
        desc: "Bonding ultra-thin veneers to enamel using German bioactive adhesive resin cements.",
        time: "Visit 2 (60 mins)",
      },
      {
        step: 5,
        title: "Occlusion Tuning & Warranty Handover",
        desc: "Final bite verification, oral hygiene coaching, and official 15-year digital warranty issuance.",
        time: "Visit 3 (30 mins)",
      },
    ],
    comparison: [
      { feature: "Enamel preparation", serene: "Only 0.2mm or NO PREP", traditional: "Aggressive 1.5mm - 2.0mm reduction" },
      { feature: "Pulp health", serene: "100% vital & safe", traditional: "High risk of root canal therapy" },
      { feature: "Post-op sensitivity", serene: "Completely painless & gentle", traditional: "Persistent tooth sensitivity" },
      { feature: "Aesthetic longevity", serene: "15 - 20 years color-stable", traditional: "Prone to dark gum margins" },
    ],
    doctorInCharge: {
      name: "Dr. Nguyen Tuan Kiet, DDS",
      role: "Head of Aesthetic Restorations & Veneers",
      exp: "15+ Years Clinical Experience",
      quote: "Every smile is a bespoke work of art. We don't just create beautiful teeth—we elevate your authentic natural charm.",
    },
    faqs: [
      {
        q: "Can porcelain veneers pop off while eating?",
        a: "No. Veneers are bonded using permanent bioactive resin cements creating a molecular bond with enamel exceeding 500 MPa strength.",
      },
      {
        q: "Do veneers cause bad breath or gum inflammation?",
        a: "Never. Our veneers are digitally milled with sub-millimeter precision margin fits, eliminating plaque traps and keeping gums pink and healthy.",
      },
      {
        q: "How many appointments are required?",
        a: "Typically only 2 to 3 appointments over 3 - 5 days to complete your flawless smile transformation.",
      },
    ],
  },
  invisalign: {
    id: "invisalign",
    slug: "invisalign",
    category: "Orthodontics",
    title: "Invisalign Clear Aligners",
    subtitle: "Invisible, comfortable with 3D ClinCheck result prediction",
    heroTagline: "World-Class Clear Orthodontics with Patented US SmartTrack Aligners",
    shortDesc:
      "Advanced US-patented SmartTrack aligners hugging teeth snugly, fully removable for dining and oral hygiene.",
    fullDesc:
      "Invisalign is the world's leading clear orthodontic system by Align Technology (USA). Utilizing proprietary SmartTrack material, it applies gentle, controlled biological forces to guide teeth into optimal alignment discreetly and painlessly.",
    duration: "12 - 24 months (depending on severity)",
    warranty: "Guaranteed progress as ClinCheck simulation",
    heroImage: "/service_invisalign.jpg",
    pricingTab: "ortho",
    galleryImages: [
      {
        url: "/service_invisalign.jpg",
        title: "Discreet Clear Aligners",
        desc: "Nearly invisible aligners hugging tooth anatomy, undetectable in daily interactions.",
      },
      {
        url: "/service_cleaning.jpg",
        title: "Effortless Oral Hygiene",
        desc: "Removable aligners making dining and brushing 100% hassle-free.",
      },
      {
        url: "/service_gum.jpg",
        title: "Harmonious Occlusion & Smile Arc",
        desc: "Perfect arch alignment and balanced lip profile upon treatment completion.",
      },
    ],
    keyBenefits: [
      {
        title: "Completely Invisible & Discreet",
        desc: "Others won't even notice you are wearing aligners even from close distances.",
        iconName: "Sparkles",
      },
      {
        title: "Predictable Results via 3D Video",
        desc: "ClinCheck 3D software visualizes every stage of tooth movement up to the final outcome.",
        iconName: "Award",
      },
      {
        title: "Removable for Ultimate Freedom",
        desc: "Easily removed when enjoying your favorite foods or brushing and flossing.",
        iconName: "CheckCircle2",
      },
      {
        title: "Painless with No Metal Brackets",
        desc: "No brackets or wires poking cheeks; gentle bio-force orthodontic movement.",
        iconName: "ShieldCheck",
      },
    ],
    clinicalSteps: [
      {
        step: 1,
        title: "iTero Element 5D Digital 3D Scan",
        desc: "Scan the entire dental arch in 60 seconds with instant smile outcome simulation.",
        time: "Visit 1 (30 mins)",
      },
      {
        step: 2,
        title: "3D ClinCheck Treatment Planning",
        desc: "Lead orthodontist designs tooth movement trajectory in collaboration with Align US specialists.",
        time: "After 3 - 5 days",
      },
      {
        step: 3,
        title: "Custom 3D Printing in the USA",
        desc: "Personalized SmartTrack aligner sets printed in the US and delivered directly to the clinic.",
        time: "Approx. 2 weeks",
      },
      {
        step: 4,
        title: "Aligner Fitting & Home Routine",
        desc: "Doctor fits attachments, provides initial aligners, and guides home changing every 7-10 days.",
        time: "Checkups every 6-8 weeks",
      },
      {
        step: 5,
        title: "Completion & Vivera Retainers",
        desc: "Lock in your ideal alignment with genuine Vivera retainers for lifetime smile stability.",
        time: "End of treatment",
      },
    ],
    comparison: [
      { feature: "Aesthetics", serene: "100% transparent & invisible", traditional: "Visible metal brackets & wires" },
      { feature: "Eating experience", serene: "Remove aligners & eat freely", traditional: "Food restrictions & food traps" },
      { feature: "Clinic checkup frequency", serene: "Every 6 - 8 weeks", traditional: "Frequent visits every 2 - 3 weeks" },
      { feature: "Discomfort & pain", serene: "Mild pressure for 1-2 days", traditional: "Aching pain after wire adjustments" },
    ],
    doctorInCharge: {
      name: "Dr. Tran Minh Chau, MSc",
      role: "Head of Invisalign Orthodontics",
      exp: "12+ Years Clinical Experience",
      quote: "Invisalign doesn't just align teeth—it sculpts a balanced facial aesthetic and refined side profile.",
    },
    faqs: [
      {
        q: "How many hours a day should I wear my aligners?",
        a: "You should wear your aligners for 20 to 22 hours per day, removing them only when eating, drinking anything other than water, and brushing.",
      },
      {
        q: "Does Invisalign require tooth extractions?",
        a: "Thanks to smart arch development and molar distalization, over 85% of Invisalign cases at SERENE require no extractions.",
      },
      {
        q: "Is Invisalign suitable for frequent travelers or expats?",
        a: "Ideal! We can provide multiple aligner sets in advance and monitor your progress remotely via the My Invisalign app.",
      },
    ],
  },
  implant: {
    id: "implant",
    slug: "implant",
    category: "Dental Implants",
    title: "Digital Dental Implants",
    subtitle: "Lifetime mastication restoration, 100% pain-free",
    heroTagline: "Rebuilding Artificial Roots with Titanium Biomimetic Precision",
    shortDesc:
      "Official Straumann (Switzerland) and Dentium (USA) fixtures placed via 3D Safe Guide navigation for rapid recovery.",
    fullDesc:
      "Digital dental implantology at SERENE Dental Spa is the most advanced missing tooth replacement available in modern medicine. By placing a biocompatible titanium fixture into the jawbone and topping it with a custom porcelain crown, you regain 99% of natural chewing efficiency and youthful facial structure.",
    duration: "1 - 3 months (Surgical placement in 15 mins)",
    warranty: "Lifetime Global Fixture Warranty",
    heroImage: "/service_implant.jpg",
    pricingTab: "implant",
    galleryImages: [
      {
        url: "/service_implant.jpg",
        title: "1-on-1 Specialist Consultation",
        desc: "Surgical plan mapped out on high-definition 3D Cone Beam CT scans.",
      },
      {
        url: "/service_cleaning.jpg",
        title: "Guided Surgery Precision",
        desc: "Flapless computer-guided placement ensuring zero bleeding and rapid healing.",
      },
      {
        url: "/service_veneer.jpg",
        title: "Permanent Aesthetic Porcelain Crown",
        desc: "Indistinguishable from natural teeth in color, luster, and biting strength.",
      },
    ],
    keyBenefits: [
      {
        title: "99% Natural Chewing Efficiency",
        desc: "Bite and enjoy firm foods without slippage, clicking, or discomfort.",
        iconName: "Award",
      },
      {
        title: "Zero Damage to Neighboring Teeth",
        desc: "Independent tooth root restoration without grinding down adjacent healthy teeth.",
        iconName: "ShieldCheck",
      },
      {
        title: "Prevents Jawbone Atrophy",
        desc: "Stimulates bone density, preventing sunken cheeks and premature facial aging.",
        iconName: "Sparkles",
      },
      {
        title: "Lifetime Durability with Proper Care",
        desc: "High osseointegration rate over 99.8% with global authentic warranty.",
        iconName: "CheckCircle2",
      },
    ],
    clinicalSteps: [
      {
        step: 1,
        title: "3D CT Cone Beam Bone Assessment",
        desc: "Evaluate jawbone height and density to design 3D Safe Guide surgical template.",
        time: "Visit 1 (30 mins)",
      },
      {
        step: 2,
        title: "Flapless Implant Placement",
        desc: "Gentle fixture placement using local anesthesia and computerized guidance.",
        time: "Visit 1 (15 mins/fixture)",
      },
      {
        step: 3,
        title: "Osseointegration Period",
        desc: "Titanium integrates securely with natural bone tissue.",
        time: "3 - 6 weeks",
      },
      {
        step: 4,
        title: "Abutment & Impression Taking",
        desc: "Digital 3D scanning of implant position to mill custom porcelain crown.",
        time: "Visit 2 (30 mins)",
      },
      {
        step: 5,
        title: "Permanent Crown Delivery",
        desc: "Secure monolithic zirconia/Emax crown, check bite, and provide warranty.",
        time: "Visit 3 (45 mins)",
      },
    ],
    comparison: [
      { feature: "Neighboring teeth", serene: "100% untouched & preserved", traditional: "Grind 2 adjacent healthy teeth for bridge" },
      { feature: "Bone preservation", serene: "Prevents jawbone atrophy", traditional: "Progressive bone loss under bridge" },
      { feature: "Durability", serene: "Lifetime with regular care", traditional: "Replacements needed every 5-7 years" },
      { feature: "Chewing sensation", serene: "Feels like authentic teeth", traditional: "Prone to food entrapment & discomfort" },
    ],
    doctorInCharge: {
      name: "TS. BS. Nguyễn Minh Đức",
      role: "Chief Medical Officer & Implant Specialist",
      exp: "18+ Years Clinical Experience (Harvard & Bern Fellow)",
      quote: "Dental implants restore not just lost teeth, but the complete joy and vitality of everyday life.",
    },
    faqs: [
      {
        q: "Is dental implant surgery painful?",
        a: "Not at all. With local anesthesia and computer-guided keyhole placement, patients report minimal discomfort, often less than a routine extraction.",
      },
      {
        q: "How long does a dental implant last?",
        a: "With good oral hygiene and routine checkups, premium Swiss implants last a lifetime.",
      },
    ],
  },
  whitening: {
    id: "whitening",
    slug: "whitening",
    category: "Aesthetic Dentistry",
    title: "Laser Whitening Spa Technology",
    subtitle: "3-5 shades brighter in a 45-minute soothing session",
    heroTagline: "Advanced Cold Laser Whitening with Zero Tooth Sensitivity",
    shortDesc:
      "Cold laser combined with US mineralizing gel brightening teeth gently with zero sensitivity.",
    fullDesc:
      "Laser teeth whitening at SERENE Dental Spa combines cold light technology with bioactive remineralizing gel. It breaks down deep stain molecules within enamel while strengthening dental crystalline structure, leaving you with a luminous, naturally white smile without sensitivity.",
    duration: "45 - 60 minutes (Single visit)",
    warranty: "Maintains brightness for 2 - 3 years",
    heroImage: "/service_whitening.jpg",
    pricingTab: "general",
    galleryImages: [
      {
        url: "/service_whitening.jpg",
        title: "Relaxing Dental Spa Experience",
        desc: "Relax in leather treatment chairs with soothing music and warm blankets.",
      },
      {
        url: "/service_cleaning.jpg",
        title: "Thorough Prophylaxis Pre-Treatment",
        desc: "Removal of extrinsic stains and tartar prior to laser activation.",
      },
      {
        url: "/service_gum.jpg",
        title: "Luminous Radiant Smile",
        desc: "Instantly 3-5 shades brighter, boosting confidence from every angle.",
      },
    ],
    keyBenefits: [
      {
        title: "3 - 5 Shades Whiter Instantly",
        desc: "Visible dramatic whitening right after a single 45-minute appointment.",
        iconName: "Sparkles",
      },
      {
        title: "Zero Sensitivity or Pulp Irritation",
        desc: "Proprietary Swiss desensitizing mineral gel protecting enamel 100%.",
        iconName: "ShieldCheck",
      },
      {
        title: "Long-Lasting Brightness",
        desc: "Remineralized enamel maintains pearlescent radiance for 2 - 3 years.",
        iconName: "Award",
      },
      {
        title: "Spa-Grade Relaxation Protocol",
        desc: "Paired with herbal foot bath and acoustic brainwave relaxation therapy.",
        iconName: "HeartHandshake",
      },
    ],
    clinicalSteps: [
      {
        step: 1,
        title: "Exam & Vita Shade Guide Baseline",
        desc: "Assess enamel shade and document starting shade score.",
        time: "10 mins",
      },
      {
        step: 2,
        title: "Oral Prophylaxis & Gingival Barrier",
        desc: "Apply protective bio-barrier protecting delicate gum tissues.",
        time: "10 mins",
      },
      {
        step: 3,
        title: "Gel Application & Cold Laser Light",
        desc: "Cold laser activates whitening particles deep within enamel matrices.",
        time: "30 mins",
      },
      {
        step: 4,
        title: "Enamel Remineralization & Shade Check",
        desc: "Apply mineralizing serum and compare shade improvement.",
        time: "10 mins",
      },
    ],
    comparison: [
      { feature: "Treatment time", serene: "Only 45 minutes in clinic", traditional: "2-3 weeks of home trays" },
      { feature: "Sensitivity level", serene: "Gentle & pain-free", traditional: "Sharp sensitivity and zings" },
      { feature: "Gingival safety", serene: "Sealed bio-barrier protection", traditional: "Risk of chemical gum burns" },
    ],
    doctorInCharge: {
      name: "Dr. Nguyen Tuan Kiet, DDS",
      role: "Cosmetic Dentistry Specialist",
      exp: "15+ Years Clinical Experience",
      quote: "A naturally radiant smile gives you an unmatched boost of confidence in career and life.",
    },
    faqs: [
      {
        q: "Does teeth whitening damage enamel?",
        a: "No. FDA-cleared whitening gels purely oxidize chromogen stain molecules without thinning or eroding enamel.",
      },
      {
        q: "What should I avoid after whitening?",
        a: "For the first 48 hours, avoid heavily pigmented food and drinks such as coffee, dark tea, soy sauce, and red wine.",
      },
    ],
  },
  "spa-cleaning": {
    id: "spa-cleaning",
    slug: "spa-cleaning",
    category: "General & Dental Spa",
    title: "Ultrasonic Dental Spa Cleaning",
    subtitle: "Gentle high-frequency ultrasonic calculus removal",
    heroTagline: "Spa-Grade Oral Prophylaxis - Fresh Breath and Absolute Confidence",
    shortDesc:
      "Piezotome gentle cleaning paired with aromatherapy and soothing facial relaxation.",
    fullDesc:
      "Dental Spa scaling at SERENE utilizes gentle ultrasonic micro-vibrations to dislodge stubborn plaque and calculus above and below the gumline without touching delicate enamel. Enjoy an herbal facial aromatherapy ritual that leaves your mouth revitalized and your breath refreshingly pure.",
    duration: "30 - 45 minutes",
    warranty: "Routine care every 6 months",
    heroImage: "/service_cleaning.jpg",
    pricingTab: "general",
    galleryImages: [
      {
        url: "/service_cleaning.jpg",
        title: "Painless Ultrasonic Technology",
        desc: "Gentle water-cooled micro-vibrations removing tartar without scraping.",
      },
      {
        url: "/service_gum.jpg",
        title: "Diamond Polish Finish",
        desc: "Smoothing enamel surfaces to delay future plaque accumulation.",
      },
      {
        url: "/service_veneer.jpg",
        title: "Herbal Aromatherapy Ritual",
        desc: "Soothing head and face relaxation with natural botanical extracts.",
      },
    ],
    keyBenefits: [
      {
        title: "Painless Piezotome Ultrasonic Scaling",
        desc: "No scraping sensations; gentle sound waves detach tartar effortlessly.",
        iconName: "ShieldCheck",
      },
      {
        title: "Eliminates Halitosis & Protects Gums",
        desc: "Removes anaerobic bacteria colonies responsible for bleeding and bad breath.",
        iconName: "Sparkles",
      },
      {
        title: "Ultra-Fine Diamond Paste Polish",
        desc: "Restores glassy smoothness to enamel, resisting stain re-deposition.",
        iconName: "Award",
      },
      {
        title: "Comprehensive 10-Point Oral Health Check",
        desc: "Thorough inspection of teeth, gums, and soft tissues for total peace of mind.",
        iconName: "CheckCircle2",
      },
    ],
    clinicalSteps: [
      {
        step: 1,
        title: "Oral Health Assessment",
        desc: "Examine gum pocket depths and tartar distribution.",
        time: "5 mins",
      },
      {
        step: 2,
        title: "Ultrasonic Calculus Scaling",
        desc: "Dislodge plaque and calculus using gentle water spray.",
        time: "20 mins",
      },
      {
        step: 3,
        title: "Prophy-Jet & Diamond Polishing",
        desc: "Polish tooth surfaces for a smooth, glossy finish.",
        time: "10 mins",
      },
      {
        step: 4,
        title: "Fluoride Mineralization",
        desc: "Strengthen enamel and prevent sensitivity.",
        time: "5 mins",
      },
    ],
    comparison: [
      { feature: "Scaling technique", serene: "Ultrasonic micro-vibrations", traditional: "Manual sharp hand scalers" },
      { feature: "Bleeding & discomfort", serene: "Minimal to none", traditional: "Frequent bleeding and aching" },
      { feature: "Atmosphere", serene: "Aromatherapy & soothing music", traditional: "Noisy, clinical hospital setting" },
    ],
    doctorInCharge: {
      name: "Dr. Le Minh Hang, DDS",
      role: "Chief of Preventative Care & Dental Spa",
      exp: "10+ Years Experience",
      quote: "Healthy, pink gums and fresh breath are the true foundation of an alluring smile.",
    },
    faqs: [
      {
        q: "How often should I get my teeth cleaned?",
        a: "Dentists recommend routine dental cleaning every 6 months to maintain peak periodontal health.",
      },
      {
        q: "Does ultrasonic cleaning make teeth loose or thin?",
        a: "No. Ultrasound vibrations only shatter calculus deposits and have zero effect on enamel or tooth roots.",
      },
    ],
  },
  "gum-contouring": {
    id: "gum-contouring",
    slug: "gum-contouring",
    category: "Aesthetic Dentistry",
    title: "Periodontal Care & Gum Esthetics",
    subtitle: "Crafting harmonious gum contours and symmetrical smile lines",
    heroTagline: "Eliminate Gummy Smiles with Painless Microsurgical Laser Technology",
    shortDesc:
      "Microsurgical Laser gum contouring with micron-level precision, painless healing, and immediate recovery.",
    fullDesc:
      "Aesthetic gum contouring at SERENE Dental Spa is a gentle microsurgical procedure designed to harmonize the balance between tooth display and gingival scalloping. Using biological soft-tissue lasers, excess gum tissue is sculpted with instant coagulation, zero bleeding, and no scarring.",
    duration: "45 - 60 minutes (Single procedure)",
    warranty: "Permanent lifetime results",
    heroImage: "/service_gum.jpg",
    pricingTab: "general",
    galleryImages: [
      {
        url: "/service_gum.jpg",
        title: "Golden Ratio Gum Symmetry",
        desc: "Balanced gingival margins framing your teeth beautifully when smiling.",
      },
      {
        url: "/service_veneer.jpg",
        title: "Comprehensive Aesthetic Synergy",
        desc: "Pairing gum contouring with veneers for a breathtaking smile makeover.",
      },
      {
        url: "/service_cleaning.jpg",
        title: "Painless Laser Precision",
        desc: "Sterile laser system promoting rapid 48-hour recovery.",
      },
    ],
    keyBenefits: [
      {
        title: "Single Session - Lifetime Result",
        desc: "Laser-sculpted gum margins do not overgrow or relapse.",
        iconName: "Award",
      },
      {
        title: "Zero Pain, 48-Hour Rapid Healing",
        desc: "Laser seals capillaries instantly; no bleeding, return to normal diet right away.",
        iconName: "ShieldCheck",
      },
      {
        title: "Custom Facial Anthropometric Ratio",
        desc: "Tooth length display calibrated in harmony with upper lip dynamics.",
        iconName: "Sparkles",
      },
      {
        title: "No Scars, Seamless Healing",
        desc: "Sub-millimeter laser cuts heal with natural biological perfection.",
        iconName: "CheckCircle2",
      },
    ],
    clinicalSteps: [
      {
        step: 1,
        title: "Digital Smile Arch Analysis",
        desc: "Measure gummy smile proportion and sketch ideal gingival zenith lines.",
        time: "15 mins",
      },
      {
        step: 2,
        title: "Painless Micro-Anesthesia",
        desc: "Gentle local anesthesia ensuring total patient comfort throughout.",
        time: "5 mins",
      },
      {
        step: 3,
        title: "Laser Gingival Sculpting",
        desc: "Microsurgical laser re-contours gum margins with instant coagulation.",
        time: "30 mins",
      },
      {
        step: 4,
        title: "Antiseptic Cleanse & Aftercare Advice",
        desc: "Cleanse surgical site and provide mild diet recommendations for 48 hours.",
        time: "10 mins",
      },
    ],
    comparison: [
      { feature: "Surgical tool", serene: "Modern biological soft-tissue laser", traditional: "Traditional steel scalpel" },
      { feature: "Bleeding & swelling", serene: "Instant clotting, zero swelling", traditional: "Heavy bleeding, 5-7 days swelling" },
      { feature: "Recovery timeline", serene: "Full comfort within 48 hours", traditional: "2-3 weeks with suture removal" },
    ],
    doctorInCharge: {
      name: "Dr. Nguyen Tuan Kiet, DDS",
      role: "Head of Cosmetic Smile Design",
      exp: "15+ Years Clinical Experience",
      quote: "A magnificent smile is defined by the seamless harmony between pearly teeth, pink gums, and radiant lips.",
    },
    faqs: [
      {
        q: "Does gum contouring hurt?",
        a: "With computer-controlled anesthesia and laser technology, you will feel no pain during the procedure and can speak normally immediately afterwards.",
      },
      {
        q: "Do I need downtime after gum surgery?",
        a: "No downtime is needed. Simply avoid overly spicy or piping hot foods for the first 1-2 days as the tissue finishes healing.",
      },
    ],
  },
};

// Aliases
baseServicesDataEn["tay-trang-rang"] = baseServicesDataEn.whitening;
baseServicesDataEn["spa-rang-mieng"] = baseServicesDataEn["spa-cleaning"];
baseServicesDataEn["dieu-tri-nha-chu"] = baseServicesDataEn["gum-contouring"];

export const servicesDataEn = baseServicesDataEn;
