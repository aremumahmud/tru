import { images } from './images'

export const services = [
  {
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
    slug: 'dementia-care',
    title: 'Dementia Care',
    lead: 'Patient, non-medical support for memory loss.',
    summary: 'Patient, non-medical memory support grounded in routine, calm, and a watchful, familiar presence.',
    icon: 'M12 3a5 5 0 0 0-5 5c0 1.5.6 2.4 1.2 3.2.5.7 1 1.3 1 2.3v2a2 2 0 0 0 2 2h1.6a2 2 0 0 0 2-2v-2c0-1 .5-1.6 1-2.3.6-.8 1.2-1.7 1.2-3.2a5 5 0 0 0-5-5ZM10 21h4',
    image: images.dementiaCare,
    intro:
      'As memory begins to fade, a calm, familiar presence brings genuine comfort. Our caregivers provide patient, non-medical support built around a dependable routine — helping your loved one feel safe, settled, and watched over at home.',
    includes: [
      'Steady routines and gentle reminders',
      'Soothing reassurance through moments of confusion',
      'Vigilant supervision for safety and wandering',
      'Familiar activities that rekindle happy memories',
      'Warm, patient companionship all day through',
    ],
    whoFor:
      'Individuals living with Alzheimer’s or another form of dementia who need patient supervision and a calm, familiar presence. This is non-medical memory support that stands alongside any medical care a loved one already receives.',
  },
]

export function getServiceBySlug(slug) {
  return services.find((s) => s.slug === slug)
}
