/* ============================================================================
 * HEEVA Clinic — Database Seeder
 * Usage: npm run prisma:seed
 * ========================================================================== */
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

async function main() {
  console.log('🌱 Seeding HEEVA Clinic database...');

  // ── Admin user ────────────────────────────────────────────────────────────
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@heeva.in';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Heeva@2025';
  const passwordHash = await bcrypt.hash(adminPassword, 10);
  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      name: 'HEEVA Admin',
      email: adminEmail,
      passwordHash,
      role: 'ADMIN',
    },
  });
  console.log(`  ✓ Admin user: ${adminEmail}`);

  // ── Doctor ────────────────────────────────────────────────────────────────
  await prisma.doctor.upsert({
    where: { slug: 'dr-meet-naik' },
    update: { photoUrl: '/images/doctor-temp.webp' },
    create: {
      name: 'Dr. Meet Naik',
      slug: 'dr-meet-naik',
      title: 'MBBS | MD (Emergency Medicine) | IDCCM (Critical Care)',
      specialty: 'Emergency Medicine & Critical Care',
      bio: 'Dr. Meet Naik is a dedicated Emergency Physician and Critical Care Specialist committed to delivering timely, evidence-based, and compassionate medical care. With extensive training from some of Gujarat\'s most respected medical institutions, he combines clinical expertise with a calm, patient-centered approach to every consultation.\n\nHe completed his MBBS from Civil Hospital, Sola, followed by an MD in Emergency Medicine from the prestigious B.J. Medical College & Civil Hospital, Ahmedabad. To further strengthen his expertise in the management of critically ill patients, he pursued the Indian Diploma in Critical Care Medicine (IDCCM) at Venus Multispeciality Hospital, Surat.\n\nDr. Meet currently serves as a Consultant Intensivist at Maitreya Multispeciality Hospital, Vesu, where he is actively involved in the care of patients with complex medical emergencies and life-threatening illnesses. His experience spans the management of acute infections, respiratory diseases, cardiac emergencies, poisoning, trauma, diabetes and hypertension-related complications, and critically ill patients requiring intensive care.\n\nAt HEEVA Clinic, Dr. Meet believes that excellent healthcare begins with listening. He focuses on understanding every patient\'s concerns, explaining medical conditions in simple language, and creating individualized treatment plans that emphasize both recovery and long-term well-being.\n\nHis philosophy is simple: provide ethical, honest, and compassionate care while treating every patient with the same attention and respect he would offer his own family.',
      education: JSON.stringify([
        'MBBS — Civil Hospital, Sola',
        'MD (Emergency Medicine) — B.J. Medical College & Civil Hospital, Ahmedabad',
        'IDCCM (Critical Care) — Venus Multispeciality Hospital, Surat',
      ]),
      experience: 8,
      photoUrl: '/images/doctor-temp.webp', // TEMP placeholder — replace with real photo via Admin → Doctors
    },
  });
  console.log('  ✓ Doctor: Dr. Meet Naik');

  // ── Services ──────────────────────────────────────────────────────────────
  const services = [
    {
      name: 'General Medical Consultation',
      icon: 'Stethoscope',
      shortDescription:
        'Comprehensive evaluation, accurate diagnosis, and personalized treatment for adults — from common illnesses to complex concerns.',
      description:
        'From common illnesses to complex medical concerns, we provide comprehensive evaluation, accurate diagnosis, and personalized treatment for adults. Every consultation begins with listening — understanding your concerns, identifying the root cause, and creating a treatment plan that fits your life, not just your symptoms.',
      features: [
        'Fever and viral illnesses',
        'Cough, cold and respiratory infections',
        'Stomach and digestive disorders',
        'Headache, body aches and fatigue',
        'Urinary tract infections',
        'Skin infections and allergic conditions',
        'Minor injuries and wound follow-up',
        'Unexplained symptoms requiring expert evaluation',
        'Second medical opinions',
      ],
    },
    {
      name: 'Chronic Disease Management',
      icon: 'Activity',
      shortDescription:
        'Structured follow-up programs for diabetes, hypertension, thyroid, asthma and more — with regular monitoring and lifestyle counselling.',
      description:
        'Managing a long-term illness is about more than prescriptions — it\'s about helping you live healthier, feel better, and prevent future complications. Our structured follow-up programs integrate regular monitoring, medication optimization, lifestyle counselling, and preventive care into every visit.',
      features: [
        'Diabetes',
        'Hypertension (High Blood Pressure)',
        'Thyroid disorders',
        'Asthma and COPD',
        'High cholesterol',
        'Heart, kidney and liver disorders',
        'Arthritis and gout',
        'Regular monitoring & medication optimization',
        'Lifestyle counselling & preventive care',
      ],
    },
    {
      name: 'Preventive & Lifestyle Medicine',
      icon: 'ShieldCheck',
      shortDescription:
        'Annual health check-ups, master health evaluations, weight management, vaccination and more — because the best treatment is prevention.',
      description:
        'The best treatment is prevention. Our preventive healthcare services help detect diseases early, reduce future health risks, and support lifelong wellness. Staying healthy is just as important as getting well.',
      features: [
        'Annual health check-ups',
        'Master health evaluations',
        'Lifestyle and nutrition counselling',
        'Weight management guidance',
        'Cardiovascular risk assessment',
        'Diabetes risk screening',
        'Smoking and tobacco cessation counselling',
        'Adult vaccination',
      ],
    },
    {
      name: 'Cardiac Evaluation',
      icon: 'HeartPulse',
      shortDescription:
        'ECG, 2D Echocardiography, blood pressure evaluation and cardiovascular risk assessment — early heart assessment makes a lifelong difference.',
      description:
        'Early heart assessment can make a lifelong difference. We provide essential cardiac screening and evaluation for individuals with symptoms, risk factors, or existing heart disease.',
      features: [
        'ECG (Electrocardiogram)',
        '2D Echocardiography',
        'Blood pressure evaluation',
        'Cardiovascular risk assessment',
      ],
    },
    {
      name: 'Medical Fitness & Pre-operative Assessment',
      icon: 'ClipboardCheck',
      shortDescription:
        'Pre-operative evaluation, anaesthesia fitness, medical fitness certificates, employment and insurance medical examinations.',
      description:
        'Whether you\'re preparing for surgery, employment, travel, or insurance requirements, we provide comprehensive medical evaluations with clear, reliable recommendations.',
      features: [
        'Pre-operative medical assessment',
        'Anaesthesia fitness evaluation',
        'Medical fitness certificates',
        'Employment medical examinations',
        'Insurance medical evaluation',
      ],
    },
    {
      name: 'Day Care & Observation Services',
      icon: 'BedDouble',
      shortDescription:
        'IV fluids, IV medications, nebulization, observation and monitoring, and short-stay medical care under professional supervision.',
      description:
        'Some medical conditions require close observation — not hospital admission. Our day-care facility offers safe, comfortable, short-stay medical care under professional supervision.',
      features: [
        'Intravenous (IV) fluids',
        'IV medications and injections',
        'Nebulization',
        'Observation and monitoring',
        'Basic emergency stabilization',
        'Short-stay medical care',
      ],
    },
    {
      name: 'Diagnostic Support',
      icon: 'Microscope',
      shortDescription:
        'ECG, blood sample collection, blood sugar and urine testing, pulse oximetry and blood pressure monitoring — all under one roof.',
      description:
        'Quick access to essential investigations allows faster diagnosis and timely treatment — all under one roof.',
      features: [
        'ECG',
        'Blood sample collection',
        'Blood sugar testing',
        'Urine testing',
        'Pulse oximetry',
        'Blood pressure monitoring',
        'Basic health assessments',
      ],
    },
    {
      name: 'Healthy Ageing & Geriatric Care',
      icon: 'HeartHandshake',
      shortDescription:
        'Comprehensive geriatric assessment, medication review, fall-risk assessment and preventive care for seniors — with dignity.',
      description:
        'Growing older deserves healthcare that is proactive, compassionate, and focused on preserving independence. Our geriatric care services help seniors stay healthy, safe, and active.',
      features: [
        'Comprehensive geriatric assessment',
        'Medication review',
        'Chronic disease monitoring',
        'Fall-risk assessment',
        'Mobility and functional evaluation',
        'Preventive healthcare for seniors',
      ],
    },
    {
      name: 'Patient Education & Health Guidance',
      icon: 'BookOpen',
      shortDescription:
        'Diabetes self-management, medication counselling, nutrition and exercise guidance — informed patients make better decisions.',
      description:
        'Great healthcare doesn\'t end with a prescription. We believe informed patients make better decisions and achieve better outcomes.',
      features: [
        'Diabetes self-management',
        'Blood pressure control',
        'Medication counselling',
        'Healthy lifestyle modification',
        'Nutrition and exercise',
        'Disease prevention',
        'Long-term wellness planning',
      ],
    },
  ];

  for (const [i, s] of services.entries()) {
    await prisma.service.upsert({
      where: { slug: slugify(s.name) },
      update: {},
      create: {
        name: s.name,
        slug: slugify(s.name),
        shortDescription: s.shortDescription,
        description: s.description,
        icon: s.icon,
        features: JSON.stringify(s.features),
        sortOrder: i + 1,
        seoTitle: `${s.name} | HEEVA Clinic — Dr. Meet Naik, Surat`,
        seoDescription: s.shortDescription,
      },
    });
  }
  console.log(`  ✓ ${services.length} services`);

  // ── Testimonials ──────────────────────────────────────────────────────────
  const testimonials = [
    {
      patientName: 'Rameshbhai Patel',
      rating: 5,
      service: 'General Medical Consultation',
      content:
        'Dr. Meet is the kind of doctor everyone wishes for. He listens patiently, explains everything in simple Gujarati, and never suggests unnecessary tests. My whole family now comes to HEEVA Clinic.',
    },
    {
      patientName: 'Kinjal Shah',
      rating: 5,
      service: 'Chronic Disease Management',
      content:
        'My father\'s diabetes and BP were never under control until we started regular follow-ups here. Dr. Meet adjusted his medicines and diet step by step. The difference in six months is remarkable.',
    },
    {
      patientName: 'Hitesh Desai',
      rating: 5,
      service: 'Cardiac Evaluation',
      content:
        'I came for a routine heart check-up. The ECG and echo were done right in the clinic, and Dr. Meet explained my reports in detail. Very transparent about costs and treatment. Highly recommended.',
    },
    {
      patientName: 'Jyotiben Chaudhary',
      rating: 5,
      service: 'Day Care & Observation Services',
      content:
        'My mother needed IV fluids and observation but didn\'t want hospital admission. The day-care facility here was perfect — clean, comfortable, and Dr. Meet monitored her himself.',
    },
    {
      patientName: 'Ankit Trivedi',
      rating: 4,
      service: 'Preventive & Lifestyle Medicine',
      content:
        'Did the master health check-up here. Everything was done in one visit and reports were explained clearly. Dr. Meet gave me a practical weight-loss plan — no crash diets, no miracle claims.',
    },
    {
      patientName: 'Meenaben Joshi',
      rating: 5,
      service: 'Healthy Ageing & Geriatric Care',
      content:
        'At 72, I finally found a doctor who treats me like family. Dr. Meet reviews all my medicines carefully and always asks about my day-to-day life. I feel safe under his care.',
    },
  ];
  for (const t of testimonials) {
    await prisma.testimonial.create({
      data: { ...t, isApproved: true, isFeatured: true },
    });
  }
  console.log(`  ✓ ${testimonials.length} testimonials`);

  // ── FAQs ──────────────────────────────────────────────────────────────────
  const faqs = [
    {
      question: 'Do I need an appointment, or can I walk in?',
      answer:
        'Appointments are recommended to avoid waiting times, but walk-ins are welcome during clinic hours. For day-care services (IV fluids, nebulization, etc.), please call ahead so we can prepare.',
      category: 'APPOINTMENTS',
    },
    {
      question: 'What are the clinic timings?',
      answer:
        'The clinic is open Monday to Saturday. Morning and evening consultation hours are available. Please check the Contact page or call us for the exact timings of the day.',
      category: 'GENERAL',
    },
    {
      question: 'Does Dr. Meet Naik treat children?',
      answer:
        'HEEVA Clinic primarily provides adult medical care. For children, we will be happy to guide you to a trusted pediatrician when needed.',
      category: 'GENERAL',
    },
    {
      question: 'Can I get my blood tests done at the clinic?',
      answer:
        'Yes. Blood sample collection, blood sugar testing, urine testing, ECG and other basic investigations are available at the clinic. Reports are usually available within 24–48 hours.',
      category: 'DIAGNOSTICS',
    },
    {
      question: 'Do you provide medical fitness certificates?',
      answer:
        'Yes, we provide medical fitness certificates for employment, insurance, and pre-operative assessment — after a proper medical evaluation at the clinic.',
      category: 'SERVICES',
    },
    {
      question: 'What happens if my condition needs hospitalization?',
      answer:
        'If your condition requires specialized care or hospitalization, we will guide you to the right specialist or healthcare facility — promptly, transparently, and with your best interests at heart. This is part of our commitment to you.',
      category: 'GENERAL',
    },
    {
      question: 'How do I book an appointment online?',
      answer:
        'Use the "Book Appointment" button on this website, fill in your details, and choose a convenient date and time. You will receive a confirmation with a booking reference. Our team may call you to confirm.',
      category: 'APPOINTMENTS',
    },
  ];
  for (const [i, f] of faqs.entries()) {
    await prisma.faq.create({ data: { ...f, sortOrder: i + 1 } });
  }
  console.log(`  ✓ ${faqs.length} FAQs`);

  // ── Blog posts ────────────────────────────────────────────────────────────
  const posts = [
    {
      title: 'Understanding High Blood Pressure: The Silent Risk',
      slug: 'understanding-high-blood-pressure',
      excerpt:
        'High blood pressure rarely shows symptoms, yet it is one of the biggest risk factors for heart attack and stroke. Here is what every adult should know.',
      tags: JSON.stringify(['Hypertension', 'Heart Health', 'Prevention']),
      content: `High blood pressure — or hypertension — is often called the "silent killer" because it usually has no symptoms until it has already caused damage.

## Why it matters

Your heart pumps blood through vessels. When the pressure in those vessels stays high for years, it strains the heart, damages arteries, and increases the risk of heart attack, stroke, kidney disease, and even dementia.

## The numbers

* Normal: below 120/80 mmHg
* Elevated: 120–129 / below 80
* Stage 1 hypertension: 130–139 / 80–89
* Stage 2 hypertension: 140+ / 90+

One reading is never enough for a diagnosis — blood pressure varies through the day. That is why we usually confirm over multiple visits or with home monitoring.

## What you can do today

* Measure your BP at least once a year after age 30
* Reduce salt intake (most of our salt comes from packaged food, not the salt shaker)
* Walk for 30 minutes daily
* Limit alcohol and quit smoking
* Manage stress — poor sleep and chronic stress push BP up

## When medicines are needed

Lifestyle changes work, but many patients genuinely need medication — and that is perfectly fine. Modern BP medicines are safe and effective. Taking them daily is far safer than leaving high BP untreated.

**At HEEVA Clinic**, we monitor your BP trends, adjust medication carefully, and never prescribe more than is medically necessary. If you are due for a check-up, book an appointment — knowing your numbers is the first step.`,
      coverImage: '/images/blog-bp.jpg',
      published: true,
      publishedAt: new Date('2026-07-10'),
      seoTitle: 'Understanding High Blood Pressure | HEEVA Clinic',
      seoDescription:
        'High blood pressure rarely shows symptoms yet is a top risk factor for heart attack and stroke. Learn the numbers, lifestyle changes, and when medication is needed.',
    },
    {
      title: 'Preventive Health Check-ups: Why "Feeling Fine" Is Not Enough',
      slug: 'preventive-health-checkups-why-they-matter',
      excerpt:
        'Most serious diseases are easiest to treat when caught early. An annual health check-up can detect diabetes, high cholesterol, and heart risk years before symptoms appear.',
      tags: JSON.stringify(['Prevention', 'Health Check-up', 'Wellness']),
      content: `Most people visit a doctor only when something hurts. But the diseases that cause the most harm — diabetes, hypertension, high cholesterol, early heart disease — usually start silently, years before symptoms appear.

## What an annual check-up can catch early

* **Diabetes** — fasting sugar and HbA1c can show pre-diabetes years before diagnosis
* **High cholesterol** — a lipid profile reveals cardiovascular risk early
* **High blood pressure** — often discovered only during routine screening
* **Thyroid disorders** — common and easily treatable when detected
* **Kidney and liver function** — simple blood tests give a clear picture
* **Anaemia and vitamin deficiencies** — common causes of chronic fatigue

## Who should get checked

* Everyone over 30, at least once a year
* If you have a family history of diabetes, heart disease, or cancer — start earlier
* If you are overweight, smoke, drink regularly, or have a sedentary job
* Before starting a new fitness program (especially after 40)

## A check-up at HEEVA Clinic

Your master health evaluation includes a detailed consultation, blood pressure measurement, ECG, and the right blood investigations for your age and risk profile. Dr. Meet explains every report in simple language — what is normal, what needs attention, and exactly what to do next. No fear-mongering, no unnecessary tests.

Prevention is the best treatment. Book your annual check-up today.`,
      coverImage: '/images/blog-checkup.jpg',
      published: true,
      publishedAt: new Date('2026-06-18'),
      seoTitle: 'Preventive Health Check-ups | HEEVA Clinic',
      seoDescription:
        'Feeling fine is not enough. Annual preventive health check-ups detect diabetes, high cholesterol, and heart risk early. Book your master health evaluation at HEEVA Clinic.',
    },
    {
      title: 'Managing Diabetes: A Practical Family Guide',
      slug: 'managing-diabetes-practical-guide',
      excerpt:
        'Diabetes is managed at home, not just at the clinic. A simple, honest guide to blood sugar monitoring, food, exercise, and medication — without guilt or fear.',
      tags: JSON.stringify(['Diabetes', 'Chronic Disease', 'Lifestyle']),
      content: `Diabetes affects almost every family in India — either a member has it, or is at risk. The good news: with the right habits and regular follow-up, most people with diabetes live long, full, active lives.

## The three pillars

**1. Monitoring.** Know your numbers: fasting sugar, post-meal sugar, and HbA1c (your 3-month average). Test regularly, keep a small diary, and bring it to every follow-up.

**2. Food.** You do not need to eat "diabetic food" — you need a balanced plate: half vegetables, a quarter protein (dal, curd, egg, fish, chicken), a quarter whole grains (roti, brown rice). Reduce sugary drinks completely and sweets to special occasions.

**3. Movement.** A 30–40 minute daily walk after dinner is one of the most effective medicines for diabetes. It works better than many tablets.

## Medications are your friend

If your doctor prescribes tablets or insulin, take them as advised. "Trying to manage without medicine" is one of the most dangerous myths in diabetes care. Modern diabetes medicines are safe and protect your heart and kidneys as a bonus.

## Red flags — see the doctor promptly

* Sugar readings repeatedly above your target
* Unexplained weight loss or extreme thirst
* Numbness, burning, or pain in feet
* Any foot wound that does not heal quickly
* Repeated infections

## Our structured follow-up program

At HEEVA Clinic, we review your sugar diary, adjust medication only when needed, check for complications early, and counsel you on food and lifestyle — in Gujarati or Hindi if you prefer. Diabetes is a journey, and you do not have to walk it alone.`,
      coverImage: '/images/blog-diabetes.jpg',
      published: true,
      publishedAt: new Date('2026-05-22'),
      seoTitle: 'Managing Diabetes: A Practical Family Guide | HEEVA Clinic',
      seoDescription:
        'A practical, honest guide to living well with diabetes — monitoring, food, exercise, and medication, plus when to see the doctor. From Dr. Meet Naik, HEEVA Clinic.',
    },
  ];
  for (const p of posts) {
    await prisma.blogPost.upsert({
      where: { slug: p.slug },
      update: { ...p },
      create: { ...p, author: 'Dr. Meet Naik' },
    });
  }
  console.log(`  ✓ ${posts.length} blog posts`);

  // ── Settings (site info, SEO defaults) ────────────────────────────────────
  const settings: { key: string; group: string; value: string; label: string }[] = [
    { key: 'site.name', group: 'SITE', value: JSON.stringify('HEEVA Clinic'), label: 'Clinic name' },
    { key: 'site.tagline', group: 'SITE', value: JSON.stringify('Your Health. Your Trust. Our Commitment.'), label: 'Tagline' },
    { key: 'site.phone', group: 'SITE', value: JSON.stringify('+91 98765 43210'), label: 'Phone (display)' },
    { key: 'site.phoneRaw', group: 'SITE', value: JSON.stringify('+919876543210'), label: 'Phone (tel: link)' },
    { key: 'site.whatsapp', group: 'SITE', value: JSON.stringify('+919876543210'), label: 'WhatsApp number' },
    { key: 'site.email', group: 'SITE', value: JSON.stringify('hello@heevaclinic.in'), label: 'Email' },
    { key: 'site.address', group: 'SITE', value: JSON.stringify('Vesu, Surat, Gujarat, India'), label: 'Address' },
    { key: 'site.addressLine2', group: 'SITE', value: JSON.stringify('Near Vesu Cross Road, Surat — 395007'), label: 'Address line 2' },
    { key: 'site.mapEmbed', group: 'SITE', value: JSON.stringify(''), label: 'Google Maps embed URL' },
    { key: 'site.timings', group: 'SITE', value: JSON.stringify([
        { day: 'Monday – Saturday', hours: '09:00 AM – 01:00 PM | 05:00 PM – 09:00 PM' },
        { day: 'Sunday', hours: 'By appointment only' },
      ]), label: 'Consultation timings' },
    { key: 'site.emergencyNote', group: 'SITE', value: JSON.stringify('In case of a medical emergency, please call 108 or visit the nearest emergency department.'), label: 'Emergency notice' },
    { key: 'seo.defaultTitle', group: 'SEO', value: JSON.stringify('HEEVA Clinic — Dr. Meet Naik | Physician & Critical Care Specialist, Surat'), label: 'Default SEO title' },
    { key: 'seo.defaultDescription', group: 'SEO', value: JSON.stringify('HEEVA Clinic, Surat — honest, evidence-based medical care by Dr. Meet Naik (MBBS, MD Emergency Medicine, IDCCM). General consultation, chronic disease management, preventive care, cardiac evaluation & more. Book an appointment.'), label: 'Default SEO description' },
    { key: 'seo.keywords', group: 'SEO', value: JSON.stringify('doctor in surat, physician surat, dr meet naik, heeva clinic, general physician vesu, diabetes doctor surat, bp treatment surat, health checkup surat, emergency medicine doctor'), label: 'Default keywords' },
  ];
  for (const s of settings) {
    await prisma.setting.upsert({ where: { key: s.key }, update: {}, create: s });
  }
  console.log(`  ✓ ${settings.length} settings`);

  // ── Gallery (TEMP placeholder photos — replace with real clinic photos) ────
  await prisma.galleryItem.deleteMany();
  const galleryItems = [
    { title: 'Clinic Reception', caption: 'Welcome to HEEVA Clinic — Vesu, Surat', imageUrl: '/images/gallery-1.webp', category: 'CLINIC' },
    { title: 'Consultation Room', caption: 'Where every consultation begins with listening', imageUrl: '/images/gallery-2.webp', category: 'CLINIC' },
    { title: 'Day Care Facility', caption: 'Comfortable short-stay care under supervision', imageUrl: '/images/gallery-3.webp', category: 'EQUIPMENT' },
    { title: 'Care in Every Detail', caption: 'Thoughtful, unhurried consultations', imageUrl: '/images/gallery-4.webp', category: 'CLINIC' },
    { title: 'Waiting Lounge', caption: 'A calm, welcoming space for patients and family', imageUrl: '/images/gallery-5.webp', category: 'CLINIC' },
    { title: 'Diagnostics Corner', caption: 'ECG, monitoring and investigations under one roof', imageUrl: '/images/gallery-6.webp', category: 'EQUIPMENT' },
  ];
  for (const [i, g] of galleryItems.entries()) {
    await prisma.galleryItem.create({ data: { ...g, sortOrder: i + 1 } });
  }
  console.log(`  ✓ ${galleryItems.length} gallery items (temp photos)`);

  // ── Sample appointments (so the dashboard is not empty) ───────────────────
  const sampleAppointments = [
    { patientName: 'Rameshbhai Patel', patientPhone: '+91 98250 11223', patientEmail: 'ramesh.patel@example.com', patientAge: 58, patientGender: 'MALE', serviceName: 'Chronic Disease Management', date: '2026-08-05', time: '10:00', status: 'CONFIRMED', source: 'WEBSITE', reason: 'Diabetes follow-up, sugar readings high' },
    { patientName: 'Kinjal Shah', patientPhone: '+91 99099 44556', patientEmail: 'kinjal.shah@example.com', patientAge: 34, patientGender: 'FEMALE', serviceName: 'General Medical Consultation', date: '2026-08-04', time: '18:30', status: 'PENDING', source: 'WEBSITE', reason: 'Fever and body ache since 2 days' },
    { patientName: 'Hitesh Desai', patientPhone: '+91 97250 77889', patientEmail: 'hitesh.desai@example.com', patientAge: 47, patientGender: 'MALE', serviceName: 'Cardiac Evaluation', date: '2026-08-03', time: '09:30', status: 'COMPLETED', source: 'PHONE', reason: 'Chest discomfort, family history of heart disease' },
  ];
  for (const a of sampleAppointments) {
    const ref = 'HEEVA-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    const service = await prisma.service.findUnique({ where: { slug: slugify(a.serviceName!) } });
    await prisma.appointment.create({
      data: {
        bookingRef: ref,
        ...a,
        serviceId: service?.id,
      },
    });
  }
  console.log('  ✓ 3 sample appointments');

  console.log('✅ Seed complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
