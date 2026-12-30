import { images } from './images'

export const serviceGroups = [
  {
    id: 'home-health',
    title: 'Home Health — Skilled Services',
    short: 'Home Health (Skilled)',
    intro:
      'Licensed nurses and therapists bring skilled, physician-directed care into the home — helping your loved one recover, manage health conditions, and stay out of the hospital.',
  },
  {
    id: 'pas',
    title: 'Personal Assistance Services (PAS) — Non-Skilled',
    short: 'PAS (Non-Skilled)',
    intro:
      'Trusted attendants help with the everyday tasks of daily living — personal care, companionship, meals, errands, and a watchful presence at home.',
  },
]

export const services = [
  {
    slug: 'skilled-nursing',
    category: 'home-health',
    title: 'Skilled Nursing',
    lead: 'Licensed nursing care, right at home.',
    summary:
      'Registered and licensed vocational nurses providing physician-directed care, health monitoring, and education at home.',
    icon: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
    image: images.skilledNursing,
    intro:
      'When a loved one needs more than a helping hand, our licensed nurses bring skilled, physician-directed care into the comfort of home — closely monitoring health, managing ongoing conditions, and keeping your family and doctors informed every step of the way.',
    includes: [
      'Nursing assessments and ongoing health monitoring',
      'Vital signs and chronic condition management (diabetes, heart failure, COPD and more)',
      'Care after a hospital stay, surgery, or illness',
      'Injections and other treatments as ordered by the physician',
      'Patient and family education to build confidence at home',
    ],
    whoFor:
      'Anyone whose physician has ordered skilled nursing care at home — after a hospital stay, during recovery, or while managing a long-term health condition.',
  },
  {
    slug: 'wound-care',
    category: 'home-health',
    title: 'Wound & Post-Surgical Care',
    lead: 'Careful healing after surgery or injury.',
    summary: 'Professional wound care, dressing changes, and post-surgical monitoring to support safe, steady healing.',
    icon: 'M4.5 14.5l10-10a3.5 3.5 0 0 1 5 5l-10 10a3.5 3.5 0 0 1-5-5ZM10 10l4 4',
    image: images.woundCare,
    intro:
      'Healing well at home takes skilled attention. Our nurses provide careful wound care and post-surgical support, watching closely for any sign of complication so recovery stays safely on track.',
    includes: [
      'Wound assessment, cleaning, and dressing changes',
      'Post-surgical incision care and monitoring',
      'Early detection of infection or complications',
      'Pain and comfort monitoring during recovery',
      'Coordination with the surgeon and primary physician',
    ],
    whoFor: 'Patients recovering from surgery, injury, or living with wounds that need professional care at home.',
  },
  {
    slug: 'medication-management',
    category: 'home-health',
    title: 'Medication Management',
    lead: 'The right medications, taken the right way.',
    summary: 'Nurse-led medication review, setup, and teaching so every prescription is taken safely and correctly.',
    icon: 'M8.5 15.5l7-7M10.5 20.5a5 5 0 0 1-7-7l6-6a5 5 0 0 1 7 7z',
    image: images.medicationManagement,
    intro:
      'Multiple prescriptions can quickly become confusing. Our nurses review medications, organize them safely, and teach your loved one and family exactly what to take and when — working hand in hand with the physician and pharmacist.',
    includes: [
      'Medication review and reconciliation',
      'Pill organizer setup and scheduling',
      'Teaching on side effects and what to watch for',
      'Monitoring how medications are working',
      'Close communication with the physician and pharmacy',
    ],
    whoFor: 'Anyone managing several medications, new prescriptions, or changes after a hospital stay.',
  },
  {
    slug: 'therapy-services',
    category: 'home-health',
    title: 'Physical, Occupational & Speech Therapy',
    lead: 'Rebuilding strength, independence, and confidence.',
    summary: 'In-home therapy to restore mobility, everyday skills, and communication after illness, injury, or surgery.',
    icon: 'M13 4a2 2 0 1 0 0 .01M10 21l2-6 3 3v3M8 11l3-3 3 2 3 1M12 15l-1-5',
    image: images.therapy,
    intro:
      'Recovery goes best where life actually happens. Our therapists work with your loved one at home to rebuild strength and balance, relearn daily tasks, and regain communication — with goals set around what matters most to them.',
    includes: [
      'Physical therapy for strength, balance, and walking',
      'Fall-prevention and home-safety recommendations',
      'Occupational therapy for dressing, bathing, and daily tasks',
      'Speech therapy for communication and swallowing',
      'A personalized plan with clear, measurable goals',
    ],
    whoFor:
      'Patients recovering from a stroke, fall, surgery, or illness, or anyone whose physician has ordered therapy at home.',
  },
  {
    category: 'pas',
    slug: 'personal-care',
    title: 'Personal Care',
    lead: 'Attentive help with the day’s essentials.',
    summary:
      'Attentive help with bathing, dressing, grooming, and the everyday tasks that keep life comfortable.',
    icon: 'M12 8a3.4 3.4 0 1 0 0-6.8 3.4 3.4 0 0 0 0 6.8ZM5 20a7 7 0 0 1 14 0',
    image: images.personalCare,
    intro:
      'The private routines of morning and evening deserve real care. Our caregivers lend a steady, respectful hand so your loved one stays fresh, comfortable, and confident — with their privacy and dignity safeguarded at every step.',
    includes: [
      'Bathing, showering, and hygiene assistance',
      'Dressing and grooming to help them feel their best',
      'A steadying hand getting safely around the house',
      'Private, dignified help in the bathroom',
      'A calm, gentle approach to every routine',
    ],
    whoFor:
      'Older adults who would welcome an attentive hand with personal routines while continuing to live comfortably at home.',
  },
  {
    category: 'pas',
    slug: 'companion-care',
    title: 'Companion Care',
    lead: 'Trusted company that brightens the day.',
    summary:
      'Friendly conversation, shared time, and a trusted presence that keeps a loved one company each day.',
    icon: 'M8.5 11.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2ZM16 11.6a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2ZM3.5 19a5 5 0 0 1 10 0M12.5 19a5 5 0 0 1 8-2.5',
    image: images.companionCare,
    intro:
      'Good company lifts the whole day. Our companions bring friendly conversation, shared activities, and a trusted, watchful presence — easing loneliness and keeping your loved one engaged with the world around them.',
    includes: [
      'Friendly conversation and genuine companionship',
      'Shared hobbies, games, and enjoyable outings',
      'A hand keeping close with family and friends',
      'Warm encouragement to stay active and social',
      'A caring, watchful eye throughout the visit',
    ],
    whoFor:
      'Seniors who spend much of the day on their own and would thrive with the comfort of regular, friendly company.',
  },
  {
    category: 'pas',
    slug: 'homemaking-meal-prep',
    title: 'Homemaking & Meal Prep',
    lead: 'A cared-for home and nourishing meals.',
    summary: 'Home-cooked meals, light housekeeping, and a clean, orderly home to feel settled in.',
    icon: 'M5 10h14M6 10V7a2 2 0 0 1 2-2 2 2 0 0 1 2 2M6 10l1 9h10l1-9',
    image: images.homemaking,
    intro:
      'A well-kept home and a good meal lift the whole day. We look after the cooking and everyday upkeep so your loved one’s surroundings stay clean, safe, and comfortably orderly.',
    includes: [
      'Home-cooked meals prepared to personal taste',
      'Grocery shopping and a spotless kitchen afterward',
      'Light housekeeping and fresh laundry',
      'Living areas kept tidy, safe, and pleasant',
      'A comfortable, orderly home to relax in',
    ],
    whoFor: 'Anyone who finds cooking and chores tiring but wants their home to stay clean, safe, and comfortable.',
  },
  {
    category: 'pas',
    slug: 'respite-care',
    title: 'Respite Care',
    lead: 'A trustworthy break for family caregivers.',
    summary: 'A reliable break for family caregivers, with their loved one safely watched over in the meantime.',
    icon: 'M12 4v6m0 0 3-3m-3 3L9 7M4 13a8 8 0 0 0 16 0',
    image: images.respiteCare,
    intro:
      'Caring for someone you love is a privilege, yet over time it can quietly wear you thin. Respite care steps in so family caregivers can rest, recharge, or simply catch their breath — knowing their loved one is safely watched over.',
    includes: [
      'Occasional or regularly scheduled relief',
      'Cover for a few hours or several days at a stretch',
      'A smooth, simple hand-off of the daily routine',
      'True reassurance while you step away',
      'Timing arranged around your week',
    ],
    whoFor: 'Family caregivers who need reliable time away to rest, work, travel, or simply recharge.',
  },
  {
    category: 'pas',
    slug: 'transportation-errands',
    title: 'Transportation & Errands',
    lead: 'Getting out safely and staying connected.',
    summary: 'Safe, reliable rides to appointments and outings, plus a hand with the weekly errands.',
    icon: 'M3 13l2-5h11l3 5M5 13h15v4H5z',
    image: images.transportation,
    intro:
      'Giving up the keys shouldn’t mean the end of an active life. We provide safe, dependable rides and take the week’s errands off your plate, keeping your loved one connected to the people and places they value.',
    includes: [
      'Safe rides to appointments, both medical and personal',
      'Trips to the pharmacy, grocery store, and shops',
      'Trips to worship, the salon, and friendly visits',
      'A hand with bags and getting settled back home',
      'Everyday errands looked after for your loved one',
    ],
    whoFor: 'Older adults who no longer drive but want to keep an active, social, and independent life close to home.',
  },
  {
    category: 'pas',
    slug: 'dementia-care',
    title: 'Dementia Care',
    lead: 'Patient, attentive support for memory loss.',
    summary: 'Patient memory support grounded in routine, calm, and a watchful, familiar presence.',
    icon: 'M12 3a5 5 0 0 0-5 5c0 1.5.6 2.4 1.2 3.2.5.7 1 1.3 1 2.3v2a2 2 0 0 0 2 2h1.6a2 2 0 0 0 2-2v-2c0-1 .5-1.6 1-2.3.6-.8 1.2-1.7 1.2-3.2a5 5 0 0 0-5-5ZM10 21h4',
    image: images.dementiaCare,
    intro:
      'As memory begins to fade, a calm, familiar presence brings genuine comfort. Our caregivers provide patient, attentive support built around a dependable routine — helping your loved one feel safe, settled, and watched over at home.',
    includes: [
      'Steady routines and gentle reminders',
      'Soothing reassurance through moments of confusion',
      'Vigilant supervision for safety and wandering',
      'Familiar activities that rekindle happy memories',
      'Warm, patient companionship all day through',
    ],
    whoFor:
      'Individuals living with Alzheimer’s or another form of dementia who need patient supervision and a calm, familiar presence. Our attendants work alongside our nurses and your loved one’s physicians whenever skilled care is also needed.',
  },
]

export function servicesInGroup(id) {
  return services.filter((s) => s.category === id)
}

export function getServiceBySlug(slug) {
  return services.find((s) => s.slug === slug)
}
