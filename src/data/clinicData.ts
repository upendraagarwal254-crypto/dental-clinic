import { DentalService, DentistProfile, ClinicInfo, PatientReview, Appointment } from '../types';

export const DEFAULT_CLINIC_INFO: ClinicInfo = {
  name: "[DENTIST/CLINIC NAME]",
  tagline: "Modern, Gentle & Comprehensive Oral Healthcare",
  headline: "Healthy Smile, Confident You",
  shortDescription: "Experience compassionate, high-tech dental care tailored to your comfort. From routine preventive cleanings to advanced smile transformations, our certified team is dedicated to your lifelong oral health.",
  dentistName: "[DENTIST NAME]",
  qualifications: "[QUALIFICATIONS]",
  experienceYears: "[YEARS]",
  address: "[ADDRESS]",
  cityStateZip: "Suite 400, Medical Arts Pavilion",
  phone: "[PHONE NUMBER]",
  email: "[EMAIL]",
  emergencyPhone: "+1 (555) 911-DENT",
  googleMapsQuery: "Dental Clinic Modern Medical Plaza",
  openingHours: [
    { day: "Monday", hours: "8:00 AM – 6:00 PM", isOpen: true },
    { day: "Tuesday", hours: "8:00 AM – 6:00 PM", isOpen: true },
    { day: "Wednesday", hours: "8:00 AM – 7:00 PM", isOpen: true },
    { day: "Thursday", hours: "8:00 AM – 6:00 PM", isOpen: true },
    { day: "Friday", hours: "8:00 AM – 5:00 PM", isOpen: true },
    { day: "Saturday", hours: "9:00 AM – 2:00 PM", isOpen: true },
    { day: "Sunday", hours: "Closed (Emergency on call)", isOpen: false },
  ]
};

export const DENTIST_PROFILE: DentistProfile = {
  name: "[DENTIST NAME]",
  title: "Lead Prosthodontist & Implantologist",
  qualifications: "[QUALIFICATIONS] (DDS, MS, FAGD)",
  experienceYears: "[YEARS] of Clinical Excellence",
  photoUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80",
  bio: "Dr. [DENTIST NAME] is a passionate, board-certified dental surgeon dedicated to providing pain-free, modern dental care in a welcoming environment. With extensive postdoctoral training in digital smile design, implantology, and biomimetic restorative techniques, Dr. [DENTIST NAME] combines advanced clinical precision with a gentle bedside manner to help every patient achieve their healthiest, most radiant smile.",
  specialties: [
    "Digital Smile Design & Aesthetics",
    "Minimally Invasive Restorative Dentistry",
    "Computer-Guided Dental Implants",
    "Pain-Free Sedation Dentistry",
    "Orthodontic Clear Aligners"
  ],
  education: [
    "Doctor of Dental Surgery (DDS) with Honors",
    "Advanced General Dentistry Residency (AEGD)",
    "Master of Science in Oral Biology & Implantology",
    "Fellow, Academy of General Dentistry (FAGD)"
  ],
  memberships: [
    "American Dental Association (ADA)",
    "International Congress of Oral Implantologists (ICOI)",
    "American Academy of Cosmetic Dentistry (AACD)",
    "State Dental Association (Board Member)"
  ],
  philosophy: "We believe dentistry should never feel intimidating. By listening closely to our patients' goals and utilizing the gentlest modern technologies, we craft tailored treatment plans that restore comfort, confidence, and lasting oral health.",
  availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
};

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: "general-dentistry",
    title: "General Dentistry",
    category: "Preventive",
    shortDescription: "Comprehensive exams, digital 3D X-rays, oral cancer screenings, and tailored preventative care for the entire family.",
    fullDescription: "Our comprehensive general examinations utilize ultra-low dose digital radiography and high-resolution intraoral cameras. We identify early indicators of enamel wear, periodontal concerns, and micro-cavities before they cause discomfort.",
    durationMinutes: 45,
    priceEstimate: "$120 - $180",
    iconName: "ShieldCheck",
    popular: true,
    benefits: [
      "Full digital cavity & gum health scan",
      "Oral cancer screening with VELscope",
      "Personalized preventive maintenance plan",
      "Gentle diagnostic touch"
    ],
    recommendedFrequency: "Every 6 months"
  },
  {
    id: "dental-cleaning",
    title: "Dental Cleaning",
    category: "Preventive",
    shortDescription: "Ultrasonic tartar removal, gentle plaque scaling, high-gloss enamel polish, and remineralizing fluoride therapies.",
    fullDescription: "Our specialized dental hygienists perform ultrasonic scaling to gently break down stubborn tartar and plaque deposits above and below the gumline. Finished with an air-flow stain removal polish that leaves your teeth feeling silky and refreshed.",
    durationMinutes: 50,
    priceEstimate: "$95 - $150",
    iconName: "Sparkles",
    popular: true,
    benefits: [
      "Ultrasonic piezo-scaling for zero sensitivity",
      "Stain removal from coffee, tea, and wine",
      "Freshens breath and guards against gingivitis",
      "Protective enamel fluoride varnish"
    ],
    recommendedFrequency: "Every 6 months"
  },
  {
    id: "teeth-whitening",
    title: "Teeth Whitening",
    category: "Cosmetic",
    shortDescription: "In-office LED laser acceleration for up to 8 shades whiter in a single hour, plus customized take-home trays.",
    fullDescription: "Reveal your brightest smile with our medical-grade whitening system. Our pH-balanced whitening gel and cool-light LED accelerator penetrate deep enamel discolorations without dehydrating or irritating sensitive dentin.",
    durationMinutes: 60,
    priceEstimate: "$299 - $450",
    iconName: "SunMedium",
    popular: true,
    benefits: [
      "Up to 8 shades whiter in one visit",
      "Integrated anti-sensitivity formulation",
      "Includes custom-molded take-home touchup kit",
      "Long-lasting luminous results"
    ],
    recommendedFrequency: "Annually or as desired"
  },
  {
    id: "dental-fillings",
    title: "Dental Fillings",
    category: "Restorative",
    shortDescription: "Natural-looking composite resin tooth-colored fillings that seamlessly bond and preserve natural tooth structure.",
    fullDescription: "We strictly utilize 100% BPA-free, mercury-free composite resins that are custom shade-matched to your natural teeth. These biomimetic restorations bond microscopically to tooth enamel, fortifying the tooth and preventing recurrent decay.",
    durationMinutes: 45,
    priceEstimate: "$150 - $280",
    iconName: "Layers",
    benefits: [
      "100% tooth-colored invisible blend",
      "Mercury-free & biocompatible materials",
      "Preserves maximum natural tooth enamel",
      "Same-day single visit restoration"
    ]
  },
  {
    id: "root-canal",
    title: "Root Canal Treatment",
    category: "Restorative",
    shortDescription: "Gentle, painless rotary endodontic therapy designed to eliminate infection and preserve your natural tooth.",
    fullDescription: "Modern root canal treatment is completely pain-free thanks to computer-guided rotary instruments and localized anesthetics. We carefully remove infected pulp tissue, sterilize the inner canal, and seal the chamber with biocompatible gutta-percha.",
    durationMinutes: 75,
    priceEstimate: "$650 - $1,100",
    iconName: "Activity",
    benefits: [
      "Immediate relief from severe toothache",
      "Saves your natural tooth from extraction",
      "Microscopic precision disinfection",
      "Painless procedure under localized sedation"
    ]
  },
  {
    id: "braces-orthodontics",
    title: "Braces / Orthodontics",
    category: "Orthodontics",
    shortDescription: "Discreet clear aligners and modern low-profile aesthetic braces to correct crowding, gaps, and bite alignment.",
    fullDescription: "Straighten your teeth seamlessly with 3D digital planning. Whether you prefer invisible removable aligners or sleek ceramic braces, we design a customized movement roadmap that optimizes your facial aesthetics and chew alignment.",
    durationMinutes: 40,
    priceEstimate: "$2,800 - $4,900",
    iconName: "Smile",
    popular: true,
    benefits: [
      "Digital 3D simulation of your future smile",
      "Removable aligners for effortless eating and hygiene",
      "Accelerated movement protocols available",
      "Complimentary retainer at treatment completion"
    ]
  },
  {
    id: "dental-implants",
    title: "Dental Implants",
    category: "Surgical",
    shortDescription: "Permanent, titanium and zirconia tooth replacements that look, feel, and function exactly like natural teeth.",
    fullDescription: "Dental implants represent the gold standard for missing teeth. Using 3D CBCT guided surgery, we place a medical-grade titanium fixture into the jawbone, topped by a handcrafted porcelain crown that restores full chewing power for life.",
    durationMinutes: 90,
    priceEstimate: "$1,800 - $3,200",
    iconName: "Anchor",
    benefits: [
      "Permanent lifetime solution for missing teeth",
      "Prevents jawbone loss and facial sagging",
      "Restores 100% natural chewing strength",
      "No damage to adjacent healthy teeth"
    ]
  },
  {
    id: "pediatric-dentistry",
    title: "Pediatric Dentistry",
    category: "Preventive",
    shortDescription: "Fun, caring, and fear-free dental visits for infants, kids, and teens, fostering happy dental habits for life.",
    fullDescription: "We make visits cheerful and educational! From protective dental sealants and cavity risk assessments to fluoride treatments and gentle habit coaching, our gentle approach ensures your child loves going to the dentist.",
    durationMinutes: 35,
    priceEstimate: "$85 - $140",
    iconName: "HeartHandshake",
    benefits: [
      "Kid-friendly terminology and comforting atmosphere",
      "Protective fissure sealants against decay",
      "Developmental bite & eruption monitoring",
      "Fun reward prize and bravery certificate"
    ],
    recommendedFrequency: "Every 6 months"
  },
  {
    id: "cosmetic-dentistry",
    title: "Cosmetic Dentistry",
    category: "Cosmetic",
    shortDescription: "Custom porcelain veneers, aesthetic bonding, gum contouring, and full smile makeovers.",
    fullDescription: "Transform the shape, symmetry, and color of your smile. Utilizing ultra-thin porcelain veneers and aesthetic bonding, we correct chips, uneven spacing, deep staining, and worn edges with lifelike optical translucency.",
    durationMinutes: 60,
    priceEstimate: "$600 - $1,500 / tooth",
    iconName: "Wand2",
    benefits: [
      "Hand-layered porcelain with natural optical luster",
      "Trial smile preview before permanent placement",
      "Stain-resistant and durable for 15+ years",
      "Customized to your facial proportions"
    ]
  }
];

export const AVAILABLE_TIME_SLOTS = [
  "08:30 AM",
  "09:15 AM",
  "10:00 AM",
  "10:45 AM",
  "11:30 AM",
  "01:15 PM",
  "02:00 PM",
  "02:45 PM",
  "03:30 PM",
  "04:15 PM",
  "05:00 PM"
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "apt-1",
    bookingRef: "DEN-48201",
    patientName: "Sophia Martinez",
    patientPhone: "+1 (555) 234-8901",
    patientEmail: "sophia.m@example.com",
    serviceId: "dental-cleaning",
    serviceName: "Dental Cleaning",
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    timeSlot: "09:15 AM",
    reason: "Routine biannual hygiene and polish",
    isFirstVisit: false,
    status: "confirmed",
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    estimatedCost: "$95 - $150"
  },
  {
    id: "apt-2",
    bookingRef: "DEN-92144",
    patientName: "James Robertson",
    patientPhone: "+1 (555) 441-2390",
    patientEmail: "j.robertson@example.com",
    serviceId: "teeth-whitening",
    serviceName: "Teeth Whitening",
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
    timeSlot: "02:00 PM",
    reason: "Preparing for wedding next month",
    isFirstVisit: true,
    status: "confirmed",
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    estimatedCost: "$299 - $450"
  },
  {
    id: "apt-3",
    bookingRef: "DEN-61033",
    patientName: "David Chen",
    patientPhone: "+1 (555) 892-3112",
    patientEmail: "dchen.tech@example.com",
    serviceId: "dental-implants",
    serviceName: "Dental Implants",
    date: new Date(Date.now() + 172800000).toISOString().split('T')[0], // 2 days
    timeSlot: "10:00 AM",
    reason: "Consultation for lower molar replacement",
    isFirstVisit: true,
    status: "pending",
    notes: "Patient inquired about 3D CBCT scan availability",
    createdAt: new Date(Date.now() - 36000000).toISOString(),
    estimatedCost: "$1,800 - $3,200"
  },
  {
    id: "apt-4",
    bookingRef: "DEN-10492",
    patientName: "Emma Watson-Clark",
    patientPhone: "+1 (555) 677-4029",
    patientEmail: "emma.wc@example.com",
    serviceId: "braces-orthodontics",
    serviceName: "Braces / Orthodontics",
    date: new Date(Date.now() + 259200000).toISOString().split('T')[0], // 3 days
    timeSlot: "03:30 PM",
    reason: "Clear aligner scan and consultation",
    isFirstVisit: false,
    status: "confirmed",
    createdAt: new Date(Date.now() - 54000000).toISOString(),
    estimatedCost: "$2,800 - $4,900"
  }
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: "rev-1",
    patientName: "Dr. Alexander Hayes",
    rating: 5,
    date: "August 18, 2026",
    treatment: "Dental Implants & Crown",
    comment: "I have always suffered from intense dental anxiety, but Dr. [DENTIST NAME] and the entire clinic team completely changed my perspective. The implant procedure was smooth, fast, and remarkably painless. My new tooth feels as sturdy and natural as my original. Truly first-class dentistry.",
    verified: true,
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "rev-2",
    patientName: "Rachel Greenberg",
    rating: 5,
    date: "August 12, 2026",
    treatment: "Teeth Whitening & Hygiene",
    comment: "The in-office laser whitening results exceeded my highest expectations. My teeth went 7 shades brighter in just under an hour without any lingering sensitivity! The clinic is spotless, ultra-modern, and everyone treated me with warmth and care.",
    verified: true,
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "rev-3",
    patientName: "Marcus Sterling",
    rating: 5,
    date: "July 29, 2026",
    treatment: "Clear Aligners / Orthodontics",
    comment: "Booking my consultations online was seamless and fast. The 3D simulation of my smile progress gave me complete confidence. Six months in, my crowding is resolved and I couldn't be happier with the outcome.",
    verified: true,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    id: "rev-4",
    patientName: "Clara & Noah Jenkins",
    rating: 5,
    date: "July 14, 2026",
    treatment: "Pediatric Dentistry",
    comment: "Took my 6-year-old son for his first proper dental checkup. Dr. [DENTIST NAME] made it feel like a fun game and explained every instrument before touching. Noah left smiling with his certificate and can't wait for his next visit!",
    verified: true,
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80"
  }
];

export const CLINIC_FEATURES = [
  {
    title: "Painless & Gentle Care",
    description: "State-of-the-art computer-controlled anesthesia, warm blankets, and gentle techniques ensure completely relaxed visits.",
    iconName: "Heart"
  },
  {
    title: "3D High-Tech Imaging",
    description: "Ultra-low radiation 3D CBCT imaging and intraoral digital scanners provide 100% precision diagnostics with no messy impressions.",
    iconName: "Cpu"
  },
  {
    title: "Transparent & Fair Pricing",
    description: "No hidden charges or surprise invoices. Comprehensive itemized treatment plans and instant insurance claim processing.",
    iconName: "BadgeDollarSign"
  },
  {
    title: "Same-Day Emergency Care",
    description: "Severe toothache or chipped tooth? We reserve daily priority slots for emergency patients needing urgent relief.",
    iconName: "ClockAlert"
  },
  {
    title: "Hospital-Grade Sterilization",
    description: "Class-B autoclave steam sterilization and multi-stage infection prevention exceeding CDC and OSHA dental protocols.",
    iconName: "ShieldCheck"
  },
  {
    title: "Flexible Online Scheduling",
    description: "Book, reschedule, or manage your appointments 24/7 with real-time slot availability and instant calendar sync.",
    iconName: "CalendarCheck"
  }
];
