/* ============================================================================
 * HEEVA Clinic — Fallback demo data + site constants
 * Used when the API is unreachable (demo mode) and for SEO defaults.
 * ========================================================================== */

export const SITE = {
  name: 'HEEVA Clinic',
  tagline: 'Your Health. Your Trust. Our Commitment.',
  phone: '+91 98765 43210',
  phoneRaw: '+919876543210',
  whatsapp: '919876543210',
  email: 'hello@heevaclinic.in',
  address: 'Vesu, Surat, Gujarat, India',
  addressLine2: 'Near Vesu Cross Road, Surat — 395007',
  timings: [
    { day: 'Monday – Saturday', hours: '09:00 AM – 01:00 PM | 05:00 PM – 09:00 PM' },
    { day: 'Sunday', hours: 'By appointment only' },
  ],
  emergencyNote:
    'In case of a medical emergency, please call 108 or visit the nearest emergency department.',
};

export const DOCTOR = {
  name: 'Dr. Meet Naik',
  slug: 'dr-meet-naik',
  title: 'MBBS | MD (Emergency Medicine) | IDCCM (Critical Care)',
  photoUrl: '/images/doctor-temp.jpg', // TEMP placeholder photo
  specialty: 'Emergency Medicine & Critical Care',
  experience: 8,
  education: [
    'MBBS — Civil Hospital, Sola',
    'MD (Emergency Medicine) — B.J. Medical College & Civil Hospital, Ahmedabad',
    'IDCCM (Critical Care) — Venus Multispeciality Hospital, Surat',
  ],
  bio: 'Dr. Meet Naik is a dedicated Emergency Physician and Critical Care Specialist committed to delivering timely, evidence-based, and compassionate medical care. With extensive training from some of Gujarat\'s most respected medical institutions, he combines clinical expertise with a calm, patient-centered approach to every consultation.\n\nHe completed his MBBS from Civil Hospital, Sola, followed by an MD in Emergency Medicine from the prestigious B.J. Medical College & Civil Hospital, Ahmedabad. To further strengthen his expertise in the management of critically ill patients, he pursued the Indian Diploma in Critical Care Medicine (IDCCM) at Venus Multispeciality Hospital, Surat.\n\nDr. Meet currently serves as a Consultant Intensivist at Maitreya Multispeciality Hospital, Vesu, where he is actively involved in the care of patients with complex medical emergencies and life-threatening illnesses. His experience spans the management of acute infections, respiratory diseases, cardiac emergencies, poisoning, trauma, diabetes and hypertension-related complications, and critically ill patients requiring intensive care.\n\nAt HEEVA Clinic, Dr. Meet believes that excellent healthcare begins with listening. He focuses on understanding every patient\'s concerns, explaining medical conditions in simple language, and creating individualized treatment plans that emphasize both recovery and long-term well-being.\n\nHis philosophy is simple: provide ethical, honest, and compassionate care while treating every patient with the same attention and respect he would offer his own family.',
  bioPreview:
    'Dr. Meet Naik is a dedicated Emergency Physician and Critical Care Specialist committed to delivering timely, evidence-based, and compassionate medical care. With extensive training from some of Gujarat\'s most respected medical institutions, he combines clinical expertise with a calm, patient-centered approach to every consultation.',
};

export const SERVICES_FALLBACK = [
  {
    id: 's1', name: 'General Medical Consultation', slug: 'general-medical-consultation',
    icon: 'Stethoscope', shortDescription: 'Comprehensive evaluation, accurate diagnosis, and personalized treatment for adults — from common illnesses to complex concerns.',
    description: 'From common illnesses to complex medical concerns, we provide comprehensive evaluation, accurate diagnosis, and personalized treatment for adults. Every consultation begins with listening — understanding your concerns, identifying the root cause, and creating a treatment plan that fits your life, not just your symptoms.',
    features: ['Fever and viral illnesses', 'Cough, cold and respiratory infections', 'Stomach and digestive disorders', 'Headache, body aches and fatigue', 'Urinary tract infections', 'Skin infections and allergic conditions', 'Minor injuries and wound follow-up', 'Unexplained symptoms requiring expert evaluation', 'Second medical opinions'],
  },
  {
    id: 's2', name: 'Chronic Disease Management', slug: 'chronic-disease-management',
    icon: 'Activity', shortDescription: 'Structured follow-up programs for diabetes, hypertension, thyroid, asthma and more — with regular monitoring and lifestyle counselling.',
    description: 'Managing a long-term illness is about more than prescriptions — it\'s about helping you live healthier, feel better, and prevent future complications. Our structured follow-up programs integrate regular monitoring, medication optimization, lifestyle counselling, and preventive care into every visit.',
    features: ['Diabetes', 'Hypertension (High Blood Pressure)', 'Thyroid disorders', 'Asthma and COPD', 'High cholesterol', 'Heart, kidney and liver disorders', 'Arthritis and gout', 'Regular monitoring & medication optimization', 'Lifestyle counselling & preventive care'],
  },
  {
    id: 's3', name: 'Preventive & Lifestyle Medicine', slug: 'preventive-lifestyle-medicine',
    icon: 'ShieldCheck', shortDescription: 'Annual health check-ups, master health evaluations, weight management, vaccination and more — because the best treatment is prevention.',
    description: 'The best treatment is prevention. Our preventive healthcare services help detect diseases early, reduce future health risks, and support lifelong wellness. Staying healthy is just as important as getting well.',
    features: ['Annual health check-ups', 'Master health evaluations', 'Lifestyle and nutrition counselling', 'Weight management guidance', 'Cardiovascular risk assessment', 'Diabetes risk screening', 'Smoking and tobacco cessation counselling', 'Adult vaccination'],
  },
  {
    id: 's4', name: 'Cardiac Evaluation', slug: 'cardiac-evaluation',
    icon: 'HeartPulse', shortDescription: 'ECG, 2D Echocardiography, blood pressure evaluation and cardiovascular risk assessment — early heart assessment makes a lifelong difference.',
    description: 'Early heart assessment can make a lifelong difference. We provide essential cardiac screening and evaluation for individuals with symptoms, risk factors, or existing heart disease.',
    features: ['ECG (Electrocardiogram)', '2D Echocardiography', 'Blood pressure evaluation', 'Cardiovascular risk assessment'],
  },
  {
    id: 's5', name: 'Medical Fitness & Pre-operative Assessment', slug: 'medical-fitness-pre-operative-assessment',
    icon: 'ClipboardCheck', shortDescription: 'Pre-operative evaluation, anaesthesia fitness, medical fitness certificates, employment and insurance medical examinations.',
    description: 'Whether you\'re preparing for surgery, employment, travel, or insurance requirements, we provide comprehensive medical evaluations with clear, reliable recommendations.',
    features: ['Pre-operative medical assessment', 'Anaesthesia fitness evaluation', 'Medical fitness certificates', 'Employment medical examinations', 'Insurance medical evaluation'],
  },
  {
    id: 's6', name: 'Day Care & Observation Services', slug: 'day-care-observation-services',
    icon: 'BedDouble', shortDescription: 'IV fluids, IV medications, nebulization, observation and monitoring, and short-stay medical care under professional supervision.',
    description: 'Some medical conditions require close observation — not hospital admission. Our day-care facility offers safe, comfortable, short-stay medical care under professional supervision.',
    features: ['Intravenous (IV) fluids', 'IV medications and injections', 'Nebulization', 'Observation and monitoring', 'Basic emergency stabilization', 'Short-stay medical care'],
  },
  {
    id: 's7', name: 'Diagnostic Support', slug: 'diagnostic-support',
    icon: 'Microscope', shortDescription: 'ECG, blood sample collection, blood sugar and urine testing, pulse oximetry and blood pressure monitoring — all under one roof.',
    description: 'Quick access to essential investigations allows faster diagnosis and timely treatment — all under one roof.',
    features: ['ECG', 'Blood sample collection', 'Blood sugar testing', 'Urine testing', 'Pulse oximetry', 'Blood pressure monitoring', 'Basic health assessments'],
  },
  {
    id: 's8', name: 'Healthy Ageing & Geriatric Care', slug: 'healthy-ageing-geriatric-care',
    icon: 'HeartHandshake', shortDescription: 'Comprehensive geriatric assessment, medication review, fall-risk assessment and preventive care for seniors — with dignity.',
    description: 'Growing older deserves healthcare that is proactive, compassionate, and focused on preserving independence. Our geriatric care services help seniors stay healthy, safe, and active.',
    features: ['Comprehensive geriatric assessment', 'Medication review', 'Chronic disease monitoring', 'Fall-risk assessment', 'Mobility and functional evaluation', 'Preventive healthcare for seniors'],
  },
  {
    id: 's9', name: 'Patient Education & Health Guidance', slug: 'patient-education-health-guidance',
    icon: 'BookOpen', shortDescription: 'Diabetes self-management, medication counselling, nutrition and exercise guidance — informed patients make better decisions.',
    description: 'Great healthcare doesn\'t end with a prescription. We believe informed patients make better decisions and achieve better outcomes.',
    features: ['Diabetes self-management', 'Blood pressure control', 'Medication counselling', 'Healthy lifestyle modification', 'Nutrition and exercise', 'Disease prevention', 'Long-term wellness planning'],
  },
];

export const VALUES = [
  {
    title: 'Trust Before Treatment',
    text: 'We recommend only what is medically necessary — never more, never less.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Compassion',
    text: 'We listen with empathy, understand your concerns, and care for you as we would our own family.',
    icon: 'HeartHandshake',
  },
  {
    title: 'Evidence-Based Care',
    text: 'Every recommendation is guided by the latest medical evidence, proven clinical practices, and your individual needs.',
    icon: 'FlaskConical',
  },
  {
    title: 'Transparency',
    text: 'We explain your diagnosis, treatment options, expected outcomes, and costs clearly, so you can make informed decisions with confidence.',
    icon: 'Eye',
  },
  {
    title: 'Prevention First',
    text: 'We believe the best healthcare prevents illness before it begins — helping you stay healthy, not just recover from disease.',
    icon: 'Sprout',
  },
  {
    title: 'Continuity of Care',
    text: 'Your care doesn\'t end after one visit. We remain your trusted partner through every stage of your healthcare journey.',
    icon: 'Infinity',
  },
];

export const TESTIMONIALS_FALLBACK = [
  { id: 't1', patientName: 'Rameshbhai Patel', rating: 5, service: 'General Medical Consultation', content: 'Dr. Meet is the kind of doctor everyone wishes for. He listens patiently, explains everything in simple Gujarati, and never suggests unnecessary tests. My whole family now comes to HEEVA Clinic.' },
  { id: 't2', patientName: 'Kinjal Shah', rating: 5, service: 'Chronic Disease Management', content: 'My father\'s diabetes and BP were never under control until we started regular follow-ups here. Dr. Meet adjusted his medicines and diet step by step. The difference in six months is remarkable.' },
  { id: 't3', patientName: 'Hitesh Desai', rating: 5, service: 'Cardiac Evaluation', content: 'I came for a routine heart check-up. The ECG and echo were done right in the clinic, and Dr. Meet explained my reports in detail. Very transparent about costs and treatment. Highly recommended.' },
  { id: 't4', patientName: 'Jyotiben Chaudhary', rating: 5, service: 'Day Care & Observation Services', content: 'My mother needed IV fluids and observation but didn\'t want hospital admission. The day-care facility here was perfect — clean, comfortable, and Dr. Meet monitored her himself.' },
  { id: 't5', patientName: 'Ankit Trivedi', rating: 4, service: 'Preventive & Lifestyle Medicine', content: 'Did the master health check-up here. Everything was done in one visit and reports were explained clearly. Dr. Meet gave me a practical weight-loss plan — no crash diets, no miracle claims.' },
  { id: 't6', patientName: 'Meenaben Joshi', rating: 5, service: 'Healthy Ageing & Geriatric Care', content: 'At 72, I finally found a doctor who treats me like family. Dr. Meet reviews all my medicines carefully and always asks about my day-to-day life. I feel safe under his care.' },
];

export const FAQS_FALLBACK = [
  { id: 'f1', question: 'Do I need an appointment, or can I walk in?', answer: 'Appointments are recommended to avoid waiting times, but walk-ins are welcome during clinic hours. For day-care services (IV fluids, nebulization, etc.), please call ahead so we can prepare.', category: 'APPOINTMENTS' },
  { id: 'f2', question: 'What are the clinic timings?', answer: 'The clinic is open Monday to Saturday. Morning and evening consultation hours are available. Please check the Contact page or call us for the exact timings of the day.', category: 'GENERAL' },
  { id: 'f3', question: 'Can I get my blood tests done at the clinic?', answer: 'Yes. Blood sample collection, blood sugar testing, urine testing, ECG and other basic investigations are available at the clinic. Reports are usually available within 24–48 hours.', category: 'DIAGNOSTICS' },
  { id: 'f4', question: 'Do you provide medical fitness certificates?', answer: 'Yes, we provide medical fitness certificates for employment, insurance, and pre-operative assessment — after a proper medical evaluation at the clinic.', category: 'SERVICES' },
  { id: 'f5', question: 'What happens if my condition needs hospitalization?', answer: 'If your condition requires specialized care or hospitalization, we will guide you to the right specialist or healthcare facility — promptly, transparently, and with your best interests at heart.', category: 'GENERAL' },
  { id: 'f6', question: 'How do I book an appointment online?', answer: 'Use the "Book Appointment" button on this website, fill in your details, and choose a convenient date and time. You will receive a confirmation with a booking reference. Our team may call you to confirm.', category: 'APPOINTMENTS' },
];

export const BLOGS_FALLBACK = [
  {
    id: 'b1', title: 'Understanding High Blood Pressure: The Silent Risk',
    slug: 'understanding-high-blood-pressure',
    excerpt: 'High blood pressure rarely shows symptoms, yet it is one of the biggest risk factors for heart attack and stroke. Here is what every adult should know.',
    author: 'Dr. Meet Naik', publishedAt: '2026-07-10T00:00:00.000Z',
    tags: ['Hypertension', 'Heart Health', 'Prevention'],
    coverImage: '/images/blog-bp.jpg',
    content: 'High blood pressure — or hypertension — is often called the "silent killer" because it usually has no symptoms until it has already caused damage.\n\n## Why it matters\n\nYour heart pumps blood through vessels. When the pressure in those vessels stays high for years, it strains the heart, damages arteries, and increases the risk of heart attack, stroke, kidney disease, and even dementia.\n\n## What you can do today\n\n* Measure your BP at least once a year after age 30\n* Reduce salt intake (most of our salt comes from packaged food, not the salt shaker)\n* Walk for 30 minutes daily\n* Limit alcohol and quit smoking\n* Manage stress — poor sleep and chronic stress push BP up\n\n**At HEEVA Clinic**, we monitor your BP trends, adjust medication carefully, and never prescribe more than is medically necessary. If you are due for a check-up, book an appointment — knowing your numbers is the first step.',
  },
  {
    id: 'b2', title: 'Preventive Health Check-ups: Why "Feeling Fine" Is Not Enough',
    slug: 'preventive-health-checkups-why-they-matter',
    excerpt: 'Most serious diseases are easiest to treat when caught early. An annual health check-up can detect diabetes, high cholesterol, and heart risk years before symptoms appear.',
    author: 'Dr. Meet Naik', publishedAt: '2026-06-18T00:00:00.000Z',
    tags: ['Prevention', 'Health Check-up', 'Wellness'],
    coverImage: '/images/blog-checkup.jpg',
    content: 'Most people visit a doctor only when something hurts. But the diseases that cause the most harm — diabetes, hypertension, high cholesterol, early heart disease — usually start silently, years before symptoms appear.\n\n## What an annual check-up can catch early\n\n* **Diabetes** — fasting sugar and HbA1c can show pre-diabetes years before diagnosis\n* **High cholesterol** — a lipid profile reveals cardiovascular risk early\n* **High blood pressure** — often discovered only during routine screening\n* **Thyroid disorders** — common and easily treatable when detected\n\n## Who should get checked\n\n* Everyone over 30, at least once a year\n* If you have a family history of diabetes, heart disease, or cancer — start earlier\n* If you are overweight, smoke, drink regularly, or have a sedentary job\n\nPrevention is the best treatment. Book your annual check-up today.',
  },
  {
    id: 'b3', title: 'Managing Diabetes: A Practical Family Guide',
    slug: 'managing-diabetes-practical-guide',
    excerpt: 'Diabetes is managed at home, not just at the clinic. A simple, honest guide to blood sugar monitoring, food, exercise, and medication — without guilt or fear.',
    author: 'Dr. Meet Naik', publishedAt: '2026-05-22T00:00:00.000Z',
    tags: ['Diabetes', 'Chronic Disease', 'Lifestyle'],
    coverImage: '/images/blog-diabetes.jpg',
    content: 'Diabetes affects almost every family in India — either a member has it, or is at risk. The good news: with the right habits and regular follow-up, most people with diabetes live long, full, active lives.\n\n## The three pillars\n\n**1. Monitoring.** Know your numbers: fasting sugar, post-meal sugar, and HbA1c (your 3-month average). Test regularly, keep a small diary, and bring it to every follow-up.\n\n**2. Food.** You do not need to eat "diabetic food" — you need a balanced plate: half vegetables, a quarter protein (dal, curd, egg, fish, chicken), a quarter whole grains (roti, brown rice). Reduce sugary drinks completely and sweets to special occasions.\n\n**3. Movement.** A 30–40 minute daily walk after dinner is one of the most effective medicines for diabetes. It works better than many tablets.\n\n## Red flags — see the doctor promptly\n\n* Sugar readings repeatedly above your target\n* Unexplained weight loss or extreme thirst\n* Numbness, burning, or pain in feet\n* Any foot wound that does not heal quickly\n\n## Our structured follow-up program\n\nAt HEEVA Clinic, we review your sugar diary, adjust medication only when needed, check for complications early, and counsel you on food and lifestyle — in Gujarati or Hindi if you prefer. Diabetes is a journey, and you do not have to walk it alone.',
  },
];

export const GALLERY_FALLBACK = [
  { id: 'g1', title: 'Clinic Reception', caption: 'Welcome to HEEVA Clinic — Vesu, Surat', imageUrl: '/images/gallery-1.webp', category: 'CLINIC' },
  { id: 'g2', title: 'Consultation Room', caption: 'Where every consultation begins with listening', imageUrl: '/images/gallery-2.webp', category: 'CLINIC' },
  { id: 'g3', title: 'Day Care Facility', caption: 'Comfortable short-stay care under supervision', imageUrl: '/images/gallery-3.webp', category: 'EQUIPMENT' },
  { id: 'g4', title: 'Care in Every Detail', caption: 'Thoughtful, unhurried consultations', imageUrl: '/images/gallery-4.webp', category: 'CLINIC' },
  { id: 'g5', title: 'Waiting Lounge', caption: 'A calm, welcoming space for patients and family', imageUrl: '/images/gallery-5.webp', category: 'CLINIC' },
  { id: 'g6', title: 'Diagnostics Corner', caption: 'ECG, monitoring and investigations under one roof', imageUrl: '/images/gallery-6.webp', category: 'EQUIPMENT' },
];
