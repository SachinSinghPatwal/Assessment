import type {
  ApproachItem,
  FacilityItem,
  Physiotherapist,
  ServiceItem,
  Testimonial,
  WhyChooseItem,
} from "../types";

export const CLINIC_INFO = {
  name: "VitaMove",
  fullName: "VitaMove Physiotherapy & Rehabilitation Center",
  tagline: "Restoring Movement. Rebuilding Strength. Empowering Life.",
  phone: "+1 (555) 234-8910",
  email: "care@vitamovephysio.com",
  address: "420 Wellness Boulevard, Suite 210, Austin, TX 78701",
  hours: [
    { days: "Monday – Friday", time: "7:30 AM – 7:00 PM" },
    { days: "Saturday", time: "8:30 AM – 4:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  stats: [
    { value: "14+", label: "Years of Clinical Excellence" },
    { value: "12,000+", label: "Patients Rehabilitated" },
    { value: "98%", label: "Patient Satisfaction Rate" },
    { value: "1:1", label: "Dedicated Care Sessions" },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: "orthopedic-rehab",
    title: "Orthopedic & Spine Rehabilitation",
    shortDescription:
      "Targeted recovery for joint replacements, fractures, back pain, and postural dysfunctions.",
    fullDescription:
      "Comprehensive assessment and structured rehabilitation for acute and chronic musculoskeletal conditions, helping restore joint mobility, spinal stability, and pain-free daily function.",
    duration: "45–60 min",
    iconName: "Bone",
    highlights: [
      "Post-surgical ACL, meniscus & joint replacement rehab",
      "Cervical & lumbar disc decompression protocols",
      "Ergonomic & postural correction programs",
    ],
  },
  {
    id: "sports-physio",
    title: "Sports Injury & Performance",
    shortDescription: "Rapid, evidence-based return-to-sport programs for athletes at every level.",
    fullDescription:
      "Biomechanics-driven injury management designed to accelerate tissue healing, correct movement asymmetries, and prevent recurrence so you return stronger.",
    duration: "60 min",
    iconName: "Activity",
    highlights: [
      "Rotator cuff, ankle sprain & hamstring recovery",
      "Running gait & biomechanical video analysis",
      "Sport-specific strength & agility conditioning",
    ],
  },
  {
    id: "neuro-rehab",
    title: "Neurological Physiotherapy",
    shortDescription:
      "Specialized neuro-rehabilitation for stroke, Parkinson’s, and balance disorders.",
    fullDescription:
      "Task-specific neuroplasticity training focused on improving balance, coordination, gait mechanics, and functional independence in a supportive environment.",
    duration: "60 min",
    iconName: "Brain",
    highlights: [
      "Stroke & acquired brain injury gait retraining",
      "Vestibular & fall-prevention balance therapy",
      "Functional mobility & neuromuscular re-education",
    ],
  },
  {
    id: "manual-therapy",
    title: "Manual Therapy & Dry Needling",
    shortDescription: "Hands-on joint mobilization, myofascial release, and trigger point therapy.",
    fullDescription:
      "Skilled hands-on techniques combined with precision dry needling to release deep myofascial restrictions, reduce inflammation, and restore pain-free range of motion.",
    duration: "45 min",
    iconName: "Sparkles",
    highlights: [
      "Joint mobilization & soft-tissue release",
      "Ultrasound-guided & trigger point dry needling",
      "Immediate pain modulation & mobility gains",
    ],
  },
  {
    id: "cardiopulmonary",
    title: "Cardiopulmonary & Post-Op Care",
    shortDescription:
      "Guided endurance and breathing rehabilitation for cardiac and thoracic recovery.",
    fullDescription:
      "Monitored, progressive exercise conditioning and respiratory physiotherapy to rebuild stamina, lung capacity, and confidence after cardiac or major surgery.",
    duration: "45 min",
    iconName: "HeartPulse",
    highlights: [
      "Monitored aerobic conditioning & pacing",
      "Diaphragmatic & airway clearance techniques",
      "Safe return to daily activity milestones",
    ],
  },
  {
    id: "electrotherapy",
    title: "Electrotherapy & Shockwave",
    shortDescription:
      "Modern modalities including shockwave, ultrasound, and TENS for tissue repair.",
    fullDescription:
      "Non-invasive therapeutic technologies used alongside active exercise to stimulate collagen remodeling, reduce chronic tendon pain, and speed recovery.",
    duration: "30–45 min",
    iconName: "Zap",
    highlights: [
      "Focused shockwave for plantar fasciitis & tendinopathy",
      "Therapeutic ultrasound & laser photobiomodulation",
      "Neuromuscular electrical stimulation (NMES)",
    ],
  },
];

export const APPROACHES: ApproachItem[] = [
  {
    id: "root-cause",
    tag: "01 · Assessment",
    title: "Root-Cause Diagnostic Screening",
    description:
      "Every patient begins with a 60-minute biomechanical and functional movement evaluation—never a rushed 10-minute check-in.",
  },
  {
    id: "evidence-based",
    tag: "02 · Treatment",
    title: "Evidence-Based Clinical Protocols",
    description:
      "We combine hands-on manual therapy with progressive resistance training backed by current clinical research.",
  },
  {
    id: "personalized",
    tag: "03 · Continuity",
    title: "1-on-1 Dedicated Physiotherapist",
    description:
      "You work with the same senior clinician throughout your recovery, ensuring consistent tracking and adaptive progression.",
  },
  {
    id: "prevention",
    tag: "04 · Longevity",
    title: "Long-Term Injury Prevention",
    description:
      "Beyond pain relief, we equip you with custom home exercise programs and movement habits to stay injury-free.",
  },
];

export const PHYSIOTHERAPISTS: Physiotherapist[] = [
  {
    id: "dr-elena-rostova",
    name: "Dr. Elena Rostova, DPT",
    role: "Clinical Director & Lead Orthopedic Specialist",
    qualifications: "DPT, OCS, Cert. MDT",
    experience: "14 Years Experience",
    specialization: "Spine & Post-Surgical Orthopedics",
    bio: "Board-certified Orthopedic Clinical Specialist with over a decade of experience rehabilitating complex spinal conditions and joint reconstructions.",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "marcus-chen",
    name: "Marcus Chen, PT, MSc",
    role: "Head of Sports Rehabilitation",
    qualifications: "MSc Sports Physio, CSCS",
    experience: "10 Years Experience",
    specialization: "ACL Recovery & Running Biomechanics",
    bio: "Former collegiate track physiotherapist specializing in high-performance return-to-sport testing, gait analysis, and tendon load management.",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "priya-nair",
    name: "Dr. Priya Nair, DPT",
    role: "Senior Neurological & Vestibular Physiotherapist",
    qualifications: "DPT, NCS",
    experience: "9 Years Experience",
    specialization: "Stroke Rehab & Vestibular Balance",
    bio: "Dedicated to helping patients regain independence after neurological events through neuroplasticity-focused gait and balance training.",
    image:
      "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: "david-miller",
    name: "David Miller, PT",
    role: "Manual Therapy & Dry Needling Specialist",
    qualifications: "BSc PT, CIDN,COMT",
    experience: "8 Years Experience",
    specialization: "Myofascial Pain & Shoulder Rehab",
    bio: "Combines precision dry needling with joint mobilization to resolve stubborn neck, shoulder, and chronic myofascial pain.",
    image:
      "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80",
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: "rehab-gym",
    title: "Clinical Rehab & Movement Studio",
    description:
      "3,200 sq. ft. open-floor training zone equipped with force plates, cable columns, and Olympic lifting platforms.",
    iconName: "Dumbbell",
  },
  {
    id: "private-suites",
    title: "Private Treatment Suites",
    description:
      "Sound-insulated, calm treatment rooms for confidential assessments, manual therapy, and dry needling.",
    iconName: "ShieldCheck",
  },
  {
    id: "diagnostics",
    title: "2D/3D Gait & Motion Lab",
    description:
      "High-speed video capture and dynamometry to measure strength symmetry and joint angles objectively.",
    iconName: "Stethoscope",
  },
  {
    id: "modalities",
    title: "Advanced Recovery Modalities",
    description:
      "Focused shockwave therapy, therapeutic ultrasound, and neuromuscular stimulation for accelerated healing.",
    iconName: "Waves",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Sarah Jenkins",
    condition: "Post-ACL Reconstruction",
    quote:
      "After my ACL surgery, I was terrified I would never run again. Marcus and the VitaMove team guided every milestone with patience and precision. Eight months later, I completed my first 10K.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: "t2",
    name: "Robert Alvarez",
    condition: "Chronic Lower Back Pain",
    quote:
      "I tried three clinics before finding Dr. Rostova. She actually listened, found the root hip mobility issue causing my back pain, and gave me a clear plan. I am completely pain-free.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: "t3",
    name: "Hannah Brooks",
    condition: "Rotator Cuff Tendinopathy",
    quote:
      "The combination of manual therapy, dry needling, and progressive strength work made all the difference. The clinic feels calm, modern, and genuinely focused on recovery.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: "t4",
    name: "Daniel Kim",
    condition: "Marathon Runner Knee Rehab",
    quote:
      "The gait analysis pinpointed why my knee kept flaring up at mile 15. Six weeks of targeted hip and quad loading got me across the finish line pain-free.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: "t5",
    name: "Elena Martinez",
    condition: "Post-Stroke Balance Recovery",
    quote:
      "Dr. Nair’s patience and structured balance drills helped me walk independently again. Every session felt encouraging and measurable.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
  },
  {
    id: "t6",
    name: "Liam O’Connor",
    condition: "Cervical Disc & Posture Care",
    quote:
      "Months of desk-related neck stiffness vanished after four weeks of manual mobilization and ergonomic coaching. Truly life-changing care.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=96&q=75",
  },
  {
    id: "t7",
    name: "Sophia Patel",
    condition: "Plantar Fasciitis",
    quote:
      "I could barely walk without heel pain every morning. Within six weeks of targeted foot strengthening and shockwave therapy, I was back to daily walks.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=96&q=75",
  },
  {
    id: "t8",
    name: "Daniel Kim",
    condition: "Shoulder Impingement",
    quote:
      "My overhead press and swimming strokes were limited for months. The progressive scapular stability program restored full, pain-free range of motion.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=96&q=75",
  },
  {
    id: "t9",
    name: "Claire Bennett",
    condition: "Post-Partum Pelvic Rehab",
    quote:
      "Thoughtful, evidence-based guidance that helped me rebuild core strength safely. Every session felt supportive and tailored to my recovery pace.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=96&q=75",
  },
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    id: "w1",
    title: "60-Minute One-on-One Care",
    description:
      "No double-booking or handing you off to aides. Your entire session is spent directly with a licensed physiotherapist.",
  },
  {
    id: "w2",
    title: "Measurable Progress Tracking",
    description:
      "We use objective strength testing and range-of-motion benchmarks so you can see your recovery in real numbers.",
  },
  {
    id: "w3",
    title: "Collaborative Medical Network",
    description:
      "We coordinate directly with orthopedic surgeons, sports physicians, and primary care doctors for seamless care.",
  },
  {
    id: "w4",
    title: "Transparent & Accessible Scheduling",
    description:
      "Early morning and Saturday appointments, direct insurance billing support, and clear treatment timelines.",
  },
];

export const SEARCHABLE_SECTIONS = [
  { id: "home-services", label: "Physiotherapy Services", category: "Home", to: "/#services" },
  { id: "home-approaches", label: "Treatment Approaches", category: "Home", to: "/#approaches" },
  { id: "home-experts", label: "Meet Our Experts", category: "Home", to: "/#experts" },
  {
    id: "home-facilities",
    label: "Facilities & Infrastructure",
    category: "Home",
    to: "/#facilities",
  },
  {
    id: "home-testimonials",
    label: "Patient Testimonials",
    category: "Home",
    to: "/#testimonials",
  },
  { id: "about-mission", label: "Mission & Vision", category: "About Us", to: "/about#mission" },
  {
    id: "about-services",
    label: "Detailed Treatment Programs",
    category: "About Us",
    to: "/about#services",
  },
  { id: "about-team", label: "Physiotherapist Profiles", category: "About Us", to: "/about#team" },
  { id: "about-why", label: "Why Choose VitaMove", category: "About Us", to: "/about#why-us" },
  {
    id: "contact-form",
    label: "Book an Appointment / Contact",
    category: "Contact Us",
    to: "/contact?enquiry=appointment",
  },
];
