import { images } from './images';

export const brand = {
  name: 'Golden Ratio',
  suffix: 'Dentistry',
  location: 'Gurgaon, India',
  localLabel: 'Dentist in Gurgaon',
  tagline: 'Precision dental care inspired by the golden ratio — where clinical excellence meets aesthetic artistry.',
  seoDescription:
    'Golden Ratio Dentistry — leading dentist in Gurgaon offering cosmetic dentistry, root canal treatment, smile design, veneers and aesthetic dental care by Dr. Lavina Mohan Bhatnagar, MDS, FCAM.',
};

export const googleReviews = {
  rating: 4.9,
  reviewCount: 127,
  profileUrl: 'https://maps.google.com/?q=Golden+Ratio+Dentistry+Gurgaon',
  label: 'Google Reviews',
  featuredReviews: [
    {
      author: 'Rajshree',
      rating: 5,
      text: 'Dr. Lavina transformed my smile with such precision and care. Best cosmetic dentistry experience in Gurgaon!',
    },
    {
      author: 'Priyanka',
      rating: 5,
      text: 'The root canal treatment was comfortable and my smile looks beautiful. Highly recommend this dentist in Gurgaon.',
    },
    {
      author: 'Rahul Mehta',
      rating: 5,
      text: 'Premium clinic and painless treatment. Best cosmetic dentistry I have had in Gurgaon.',
    },
    {
      author: 'Anushka Gupta',
      rating: 5,
      text: 'From smile design consultation to treatment, everything was explained clearly. Dr. Bhatnagar is truly an expert.',
    },
  ],
};

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Doctor', href: '#doctors' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const trustStats = [
  { icon: '✦', value: '15+', label: 'Years Experience' },
  { icon: '◆', value: '1000+', label: 'Happy Patients' },
  { icon: '★', value: 'MDS', label: 'Specialist Degree' },
  { icon: '✧', value: 'FCAM', label: 'Aesthetic Medicine' },
];

export const whyChooseUs = [
  {
    icon: '⚡',
    title: 'Clinical Excellence',
    description: 'Advanced specialization in Conservative Dentistry & Endodontics with evidence-based, precision-driven treatment.',
  },
  {
    icon: '◈',
    title: 'Ethical Practice',
    description: 'Transparent, patient-first care with honest recommendations focused on preserving your natural smile.',
  },
  {
    icon: '📚',
    title: 'Patient Education',
    description: 'Empowering you with knowledge to make informed decisions and maintain lifelong oral wellness.',
  },
  {
    icon: '♡',
    title: 'Compassionate Care',
    description: 'Minimally invasive techniques in a comfort-first environment tailored to your unique needs.',
  },
];

export const services = [
  {
    title: 'Root Canal Treatment in Gurgaon',
    description: 'Painless root canal and endodontic care by an MDS specialist — preserving your natural teeth with precision.',
    image: images.services.endodontics,
  },
  {
    title: 'Conservative & Restorative Dentistry',
    description: 'Tooth-coloured fillings and restorations at our Gurgaon clinic — protecting and rebuilding your natural smile.',
    image: images.services.restorative,
  },
  {
    title: 'Cosmetic Dentistry Gurgaon',
    description: 'Smile design, veneers and complete cosmetic transformations by an FCAM-certified aesthetic specialist.',
    image: images.services.smileDesign,
  },
  {
    title: 'Teeth Whitening & Dental Aesthetics',
    description: 'Professional whitening and facial aesthetic treatments for a brighter, youthful appearance in Gurgaon.',
    image: images.services.aesthetics,
  },
  {
    title: 'Full Mouth Rehabilitation',
    description: 'Complete restorative care restoring function, health, and confidence to your entire smile.',
    image: images.services.rehabilitation,
  },
  {
    title: 'Preventive Dental Care',
    description: 'Routine checkups and oral wellness programs — your trusted family dentist in Gurgaon.',
    image: images.services.preventive,
  },
];

export const servicesDetailed = [
  {
    id: 'root-canal',
    title: 'Root Canal Treatment (Endodontics)',
    shortTitle: 'Root Canal',
    keyword: 'Root canal in Gurgaon',
    longDescription:
      'Our Gurgaon clinic offers advanced, minimally invasive root canal treatment led by Dr. Lavina Bhatnagar, MDS in Conservative Dentistry & Endodontics. We focus on saving your natural tooth with precision techniques and maximum patient comfort.',
    benefits: [
      'Painless, modern endodontic techniques',
      'MDS specialist-led treatment',
      'Same-day pain relief in most cases',
      'Tooth preservation over extraction',
    ],
    faqs: [
      {
        question: 'Is root canal treatment painful?',
        answer: 'No. With modern anesthesia and Dr. Bhatnagar\'s minimally invasive approach, root canal treatment at our Gurgaon clinic is comfortable and virtually pain-free.',
      },
      {
        question: 'How long does a root canal take?',
        answer: 'Most cases are completed in 1–2 visits. Complex cases may require an additional appointment for optimal results.',
      },
    ],
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry & Smile Design',
    shortTitle: 'Cosmetic Dentistry',
    keyword: 'Cosmetic dentistry Gurgaon',
    longDescription:
      'Transform your smile with comprehensive cosmetic dentistry in Gurgaon. Dr. Bhatnagar combines her MDS expertise with FCAM aesthetic medicine training to deliver natural, harmonious smile makeovers tailored to your facial features.',
    benefits: [
      'Personalised smile design consultation',
      'Veneers, bonding and contouring',
      'FCAM-certified aesthetic expertise',
      'Digital smile preview planning',
    ],
    faqs: [
      {
        question: 'What is smile design?',
        answer: 'Smile design harmonises tooth shape, colour and proportion with your facial features — a specialty Dr. Bhatnagar has extensively researched and practised.',
      },
      {
        question: 'How long do cosmetic results last?',
        answer: 'With proper care, veneers and cosmetic restorations can last 10–15+ years. We provide a personalised maintenance plan after treatment.',
      },
    ],
  },
  {
    id: 'veneers',
    title: 'Dental Veneers & Tooth-Coloured Restorations',
    shortTitle: 'Veneers',
    keyword: 'Veneers in Gurgaon',
    longDescription:
      'Achieve a flawless smile with custom dental veneers and tooth-coloured restorations at Golden Ratio Dentistry, Gurgaon. Our conservative approach preserves maximum natural tooth structure while delivering stunning aesthetic results.',
    benefits: [
      'Ultra-thin, natural-looking veneers',
      'Minimally invasive tooth preparation',
      'Stain-resistant ceramic materials',
      'Same-week smile transformations available',
    ],
    faqs: [
      {
        question: 'Are veneers suitable for everyone?',
        answer: 'Veneers work best for discoloured, chipped or slightly misaligned teeth. Dr. Bhatnagar will assess your case during a free consultation in Gurgaon.',
      },
      {
        question: 'Do veneers look natural?',
        answer: 'Yes. We custom-match shade, shape and translucency to blend seamlessly with your natural teeth and facial aesthetics.',
      },
    ],
  },
  {
    id: 'whitening',
    title: 'Teeth Whitening',
    shortTitle: 'Teeth Whitening',
    keyword: 'Teeth whitening Gurgaon',
    longDescription:
      'Professional in-clinic and take-home teeth whitening at our Gurgaon dental clinic. Safe, effective treatments that brighten your smile by several shades under specialist supervision.',
    benefits: [
      'Up to 8 shades whiter in one session',
      'Enamel-safe professional formulas',
      'Custom take-home kits available',
      'Long-lasting results with proper care',
    ],
    faqs: [
      {
        question: 'Is professional whitening better than home kits?',
        answer: 'Yes. Professional whitening uses higher-grade, dentist-supervised formulas that are safer and deliver faster, more even results than over-the-counter products.',
      },
      {
        question: 'Will whitening damage my teeth?',
        answer: 'When performed by a qualified dentist, professional whitening is safe and does not harm enamel. Dr. Bhatnagar assesses suitability before treatment.',
      },
    ],
  },
  {
    id: 'restorative',
    title: 'Conservative & Restorative Dentistry',
    shortTitle: 'Restorative Care',
    keyword: 'Restorative dentist Gurgaon',
    longDescription:
      'Preserve and restore your natural teeth with conservative dentistry at our Gurgaon clinic. From tooth-coloured fillings to full mouth rehabilitation, every treatment prioritises long-term oral health.',
    benefits: [
      'Tooth-coloured composite fillings',
      'Crowns, inlays and onlays',
      'Full mouth rehabilitation',
      'Minimally invasive techniques',
    ],
    faqs: [
      {
        question: 'What is conservative dentistry?',
        answer: 'Conservative dentistry preserves as much natural tooth structure as possible while restoring function and aesthetics — a core philosophy at Golden Ratio Dentistry.',
      },
      {
        question: 'Do you offer full mouth rehabilitation?',
        answer: 'Yes. We create comprehensive treatment plans for complex cases involving multiple teeth, bite issues and aesthetic concerns.',
      },
    ],
  },
  {
    id: 'preventive',
    title: 'Preventive Dental Care',
    shortTitle: 'Preventive Care',
    keyword: 'Family dentist Gurgaon',
    longDescription:
      'Stay ahead of dental problems with preventive care at the best dentist in Gurgaon for families. Regular checkups, cleanings and personalised oral health guidance keep your smile healthy for life.',
    benefits: [
      'Comprehensive dental examinations',
      'Professional scaling and polishing',
      'Cavity prevention programmes',
      'Personalised oral hygiene guidance',
    ],
    faqs: [
      {
        question: 'How often should I visit the dentist?',
        answer: 'We recommend a checkup every 6 months. Patients with specific conditions may benefit from more frequent visits — Dr. Bhatnagar will advise you.',
      },
      {
        question: 'Do you treat children and families?',
        answer: 'Yes. We welcome patients of all ages and provide gentle, family-friendly dental care at our Gurgaon clinic.',
      },
    ],
  },
];

export const beforeAfterCases = [
  {
    before: images.beforeAfter.case1.before,
    after: images.beforeAfter.case1.after,
    label: 'Smile Makeover',
  },
  {
    before: images.beforeAfter.case2.before,
    after: images.beforeAfter.case2.after,
    label: 'Cosmetic Restoration',
  },
  {
    before: images.beforeAfter.case3.before,
    after: images.beforeAfter.case3.after,
    label: 'Restorative Dentistry',
  },
];

export const testimonials = [
  {
    name: 'Rajshree',
    quote: 'Dr. Lavina transformed my smile with such precision and care. I feel confident every day — thank you Golden Ratio Dentistry!',
    photo: images.testimonials[0],
    rating: 5,
  },
  {
    name: 'Priyanka',
    quote: 'Her approach is so patient-focused and transparent. The root canal treatment was comfortable and my smile looks beautiful.',
    photo: images.testimonials[1],
    rating: 5,
  },
  {
    name: 'Anushka Gupta',
    quote: 'From consultation to smile design, everything was explained clearly. Dr. Bhatnagar is truly an expert — highly recommend!',
    photo: images.testimonials[2],
    rating: 5,
  },
  {
    name: 'Rahul Mehta',
    quote: 'The clinic feels premium and the treatment was painless. Best cosmetic dentistry experience I have had in Gurgaon.',
    photo: images.testimonials[3],
    rating: 5,
  },
  {
    name: 'Neha Sharma',
    quote: 'Evidence-based care with genuine compassion. Dr. Lavina helped me understand every step and the results exceeded expectations.',
    photo: images.testimonials[4],
    rating: 5,
  },
];

export const galleryImages = [
  { src: images.gallery[0] },
  { src: images.gallery[1] },
  { src: images.gallery[2] },
  { src: images.gallery[3] },
  { src: images.gallery[4] },
  { src: images.gallery[5] },
];

export const journeySteps = [
  {
    step: '01',
    icon: '📅',
    title: 'Schedule Your Consultation',
    description: 'Book online or reach out to us. We will work around your convenience.',
  },
  {
    step: '02',
    icon: '🔍',
    title: 'Personal Evaluation',
    description: 'A thorough assessment to craft your personalised, evidence-based treatment plan.',
  },
  {
    step: '03',
    icon: '✨',
    title: 'Begin Treatment',
    description: 'Minimally invasive care tailored to your comfort, oral health, and aesthetic goals.',
  },
  {
    step: '04',
    icon: '💎',
    title: 'Maintain & Shine',
    description: 'Ongoing guidance and preventive care to keep your smile radiant for life.',
  },
];

export const doctorProfile = {
  quote: 'Every smile deserves expert care, thoughtful attention, and a commitment to excellence.',
  name: 'Dr. Lavina Mohan Bhatnagar',
  title: 'Founder & Chief Dental Surgeon',
  credentials: [
    'MDS (Conservative Dentistry & Endodontics)',
    'FCAM (Fellowship in Cosmetology and Aesthetic Medicine)',
    'MBA (Hospital Management)',
    'BDS (Bachelors in Dental Surgery)',
  ],
  photo: images.doctors.lavina,
  intro: 'Dr. Lavina Mohan Bhatnagar, Founder and Chief Dental Surgeon at Golden Ratio Dentistry, Gurgaon, India, is a highly qualified dental professional with expertise in Conservative Dentistry, Endodontics, Cosmetic Dentistry, Cosmetology and Aesthetic Medicine.',
  bio: [
    'Renowned for her precision, patient-focused care, and commitment to excellence, she has successfully helped thousands of patients achieve optimal oral health and confident smiles. Her expertise is further enhanced by a Fellowship in Cosmetology and Aesthetic Medicine (FCAM), enabling comprehensive smile enhancement and facial aesthetic solutions.',
    'Holding an MDS in Conservative Dentistry and Endodontics, Dr. Bhatnagar specializes in preserving natural teeth through advanced restorative and root canal treatments. Complementing her clinical expertise, she also holds an MBA in Hospital Management — bringing quality-driven practice and exceptional patient experience.',
    'She is committed to personalized, evidence-based dental care tailored to every patient — preserving natural dentition whenever possible while enhancing both oral health and aesthetics through minimally invasive techniques and long-term wellness.',
  ],
  vision: 'By combining advanced dental expertise with aesthetic principles and healthcare management knowledge, Dr. Bhatnagar strives to deliver comprehensive care that improves not only oral health but also confidence and overall quality of life.',
  trustPoints: [
    '15+ years of professional experience',
    'Advanced specialization in Conservative Dentistry & Endodontics',
    'Expertise in Cosmetic Dentistry and Aesthetic Medicine',
    'Personalized treatment plans tailored to individual needs',
    'Strong commitment to patient comfort and satisfaction',
    'Ethical, transparent, and evidence-based clinical practice',
  ],
  qualifications: [
    'MDS – Conservative Dentistry & Endodontics',
    'FCAM – Fellowship in Cosmetology & Aesthetic Medicine',
    'MBA – Hospital Management',
    'BDS – Bachelor of Dental Surgery',
  ],
  research: [
    'Research on minimally invasive and conservative approaches to Access Cavity',
    'Extensive study on Smile Design',
  ],
  expertise: [
    'Root Canal Treatment (Endodontics)',
    'Conservative and Restorative Dentistry',
    'Smile Designing and Cosmetic Dentistry',
    'Dental Aesthetics',
    'Tooth-Coloured Fillings and Restorations',
    'Full Mouth Rehabilitation',
    'Preventive Dental Care',
    'Facial Aesthetic Procedures',
    'Patient-Centric Treatment Planning',
  ],
  coreValues: [
    'Clinical Excellence',
    'Ethical Practice',
    'Patient Education',
    'Compassionate Care',
    'Innovation in Dentistry',
    'Continuous Professional Development',
  ],
};

export const faqs = [
  {
    question: 'Can I consult Dr. Bhatnagar before deciding on treatment?',
    answer: 'Absolutely. We offer initial consultations where Dr. Bhatnagar evaluates your needs, explains all available options with transparent pricing, and creates a personalised treatment plan.',
  },
  {
    question: 'What is Conservative Dentistry?',
    answer: 'Conservative dentistry focuses on preserving your natural teeth through minimally invasive restorative techniques, tooth-coloured fillings, and advanced root canal treatments — a core specialty of Dr. Bhatnagar.',
  },
  {
    question: 'Does the clinic offer cosmetic and aesthetic treatments?',
    answer: 'Yes. With her FCAM fellowship, Dr. Bhatnagar provides comprehensive smile design, cosmetic dentistry, dental aesthetics, and facial aesthetic procedures alongside clinical treatments.',
  },
  {
    question: 'Is root canal treatment painful?',
    answer: 'Modern endodontic techniques make root canal treatment comfortable and virtually pain-free. Dr. Bhatnagar prioritises patient comfort with minimally invasive, precision-driven care.',
  },
  {
    question: 'What is smile design?',
    answer: 'Smile design is a comprehensive aesthetic approach that harmonises tooth shape, colour, and proportion with facial features — an area of extensive study and expertise at Golden Ratio Dentistry.',
  },
  {
    question: 'How do I maintain results after treatment?',
    answer: 'Dr. Bhatnagar emphasises patient education and preventive care. We provide tailored guidance to help you maintain optimal oral health and your confident smile for life.',
  },
];

export const clinicInfo = {
  name: 'Golden Ratio Dentistry',
  streetAddress: 'Gurgaon, Haryana',
  address: 'Golden Ratio Dentistry, Gurgaon, Haryana, India',
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'hello@goldenratiodentistry.in',
  website: 'https://goldenratiodentistry.in',
  postalCode: '122001',
  geo: { lat: 28.4595, lng: 77.0266 },
  mapsUrl: 'https://maps.google.com/?q=Golden+Ratio+Dentistry+Gurgaon',
};

export { images };
