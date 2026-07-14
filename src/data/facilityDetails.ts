import type { LucideIcon } from 'lucide-react';
import {
  HeartPulse, Dumbbell, Flame, Flower2, Music, Waves, Thermometer,
  Lock, ShowerHead, Car, Wifi, Coffee, Package,
} from 'lucide-react';

export const facilityIconMap: Record<string, LucideIcon> = {
  HeartPulse, Dumbbell, Flame, Flower2, Music, Waves, Thermometer,
  Lock, ShowerHead, Car, Wifi, Coffee, Package,
};

export interface FacilityDetail {
  slug: string;
  name: string;
  icon: string;
  tagline: string;
  heroImage: string;
  gallery: string[];
  longDescription: string;
  equipment: { name: string; detail: string }[];
  benefits: string[];
  safety: string[];
  trainerRecommendation: {
    name: string;
    role: string;
    image: string;
    quote: string;
  };
  faqs: { q: string; a: string }[];
  hours: string;
  capacity: string;
}

export const facilityDetails: FacilityDetail[] = [
  {
    slug: 'cardio-area',
    name: 'Cardio Area',
    icon: 'HeartPulse',
    tagline: 'Endurance starts here',
    heroImage: 'https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=1920',
    gallery: [
      'https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/28080/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200',
    ],
    longDescription: 'Our Cardio Area spans over 4,000 sq ft with premium treadmills, ellipticals, stair climbers, and rowing machines — each equipped with personal HD screens, Netflix, and Spotify integration. Whether you are warming up, doing steady-state cardio, or pushing through HIIT intervals, every machine is maintained to commercial-grade standards with shock-absorbing decks that protect your joints.',
    equipment: [
      { name: 'Technogym Treadmills', detail: '8 units with 15% incline, shock-absorption, and personal HD touchscreens' },
      { name: 'Precor Ellipticals', detail: '6 cross-trainers with adjustable stride and resistance' },
      { name: 'Concept2 Rowers', detail: '4 Model-D rowing machines with PM5 performance monitors' },
      { name: 'Stair Climbers', detail: '3 StepMill machines for high-intensity leg conditioning' },
      { name: 'Assault Air Bikes', detail: '4 air-resistance bikes for unlimited intensity' },
    ],
    benefits: [
      'Improved cardiovascular health and stamina',
      'Calorie burn for weight management',
      'Low-impact options for joint-friendly training',
      'Personal entertainment on every machine',
      'Heart-rate zone training with compatible wearables',
    ],
    safety: [
      'Always use the safety clip on treadmills',
      'Wipe down equipment after use — sanitiser stations provided',
      'Stay hydrated — water bottles only in the cardio zone',
      'Beginners should start with 15-20 min sessions and build gradually',
      'Stop immediately if you feel dizzy or experience chest pain',
    ],
    trainerRecommendation: {
      name: 'Ananya Iyer',
      role: 'Nutrition & Wellness Coach',
      image: 'https://images.pexels.com/photos/3768512/pexels-photo-3768512.jpeg?auto=compress&cs=tinysrgb&w=600',
      quote: 'Pair 30 minutes of steady-state cardio with a balanced nutrition plan and you will see measurable results in just four weeks. Consistency beats intensity.',
    },
    faqs: [
      { q: 'Do I need to book a cardio machine in advance?', a: 'No. We have 25+ cardio machines, so availability is rarely an issue. During peak hours (6-8 AM and 6-8 PM), there is a 30-minute time limit when others are waiting.' },
      { q: 'Can I connect my headphones to the machine screens?', a: 'Yes. All cardio machines support Bluetooth headphones, or you can use the 3.5mm jack provided. The screens also have built-in speakers.' },
      { q: 'Are the treadmills suitable for beginners?', a: 'Absolutely. Start at 3-4 km/h and gradually increase. Our trainers can help you set up a beginner-friendly cardio programme.' },
    ],
    hours: '5:00 AM – 11:00 PM',
    capacity: '25+ machines',
  },
  {
    slug: 'strength-zone',
    name: 'Strength Zone',
    icon: 'Dumbbell',
    tagline: 'Build serious power',
    heroImage: 'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1920',
    gallery: [
      'https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/28080/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    longDescription: 'The Strength Zone is the heart of FitSphere Pro — 6,000 sq ft of Olympic-grade free weights, plate-loaded machines, squat racks, and deadlift platforms. With calibrated plates, competition-grade barbells, and a dedicated power-lifting area, this is where serious strength is built. Rubber flooring throughout absorbs impact and reduces noise.',
    equipment: [
      { name: 'Eleiko Olympic Barbells', detail: '6 competition-grade bars (20 kg, IWF certified)' },
      { name: 'Squat Racks & Power Cages', detail: '8 rigs with safety bars and pull-up stations' },
      { name: 'Plate-Loaded Machines', detail: 'Hammer Strength — chest press, row, shoulder, leg press' },
      { name: 'Dumbbells', detail: '2.5 kg to 50 kg in 2.5 kg increments, rack-mounted' },
      { name: 'Deadlift Platforms', detail: '4 dedicated platforms with calibrated plates' },
    ],
    benefits: [
      'Increased muscle mass and metabolic rate',
      'Stronger bones, tendons, and ligaments',
      'Improved posture and functional strength',
      'Access to Olympic-grade equipment',
      'Dedicated power-lifting area for serious lifters',
    ],
    safety: [
      'Always use collars on barbells to secure plates',
      'Use a spotter or safety bars for heavy bench press and squats',
      'Never drop dumbbells — use rubber flooring zones for controlled release',
      'Return weights to racks after use to prevent trip hazards',
      'Wear appropriate footwear — flat soles for lifting, no sandals',
    ],
    trainerRecommendation: {
      name: 'Arjun Reddy',
      role: 'Head Strength Coach',
      image: 'https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&w=600',
      quote: 'Strength is a skill. Master the technique first, then add load. Progressive overload over months — not days — is what builds lasting power.',
    },
    faqs: [
      { q: 'Is the Strength Zone suitable for beginners?', a: 'Yes. We have dumbbells starting at 2.5 kg and machines with adjustable resistance. Book a free strength orientation with one of our coaches.' },
      { q: 'Can I use chalk in the Strength Zone?', a: 'Liquid chalk is permitted. Powdered chalk is not allowed to keep the area clean and air-quality safe.' },
      { q: 'Are there weight-lifting belts available?', a: 'Yes, we provide community belts in various sizes. We recommend bringing your own if you lift regularly.' },
    ],
    hours: '5:00 AM – 11:00 PM',
    capacity: '50+ stations',
  },
  {
    slug: 'crossfit-box',
    name: 'CrossFit Box',
    icon: 'Flame',
    tagline: 'Forged through intensity',
    heroImage: 'https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&w=1920',
    gallery: [
      'https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/703012/pexels-photo-703012.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    longDescription: 'Our CrossFit Box is a dedicated 3,500 sq ft functional-training area with rigs, pull-up bars, rope climbs, box jumps, sled tracks, and open floor space for WODs. Whether you are a seasoned CrossFit athlete or a beginner looking to try functional fitness, our certified coaches run structured classes that scale to every level.',
    equipment: [
      { name: 'Rogue Infinity Rigs', detail: '2 multi-station rigs with pull-up bars, rings, and squat stations' },
      { name: 'Box Jumps', detail: '6 boxes (20", 24", 30" heights)' },
      { name: 'Battle Ropes', detail: '4 anchored sets, 50 ft heavy-duty' },
      { name: 'Sled Push Track', detail: '15-metre turf track with push/pull sleds' },
      { name: 'Kettlebells', detail: '8 kg to 32 kg in various weights' },
    ],
    benefits: [
      'Full-body functional fitness',
      'Improved agility, power, and coordination',
      'Community-driven motivation and accountability',
      'Scalable workouts for all fitness levels',
      'High calorie burn in short sessions',
    ],
    safety: [
      'Attend the On-Ramp programme before joining WODs if you are new to CrossFit',
      'Always warm up properly — coaches lead every class warm-up',
      'Scale weights and movements to your ability — ask the coach if unsure',
      'Use wrist wraps and knee sleeves for heavy lifting sessions',
      'No ego lifting — prioritise form over weight',
    ],
    trainerRecommendation: {
      name: 'Vikram Singh',
      role: 'CrossFit Level 3 Trainer',
      image: 'https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=600',
      quote: 'CrossFit is for everyone. Every movement can be scaled. Show up, do the work, and the results will follow — faster than you think.',
    },
    faqs: [
      { q: 'Do I need prior experience to join CrossFit classes?', a: 'No. Our On-Ramp programme teaches you the foundational movements over 4 sessions. Once completed, you can join any WOD.' },
      { q: 'How are classes structured?', a: 'Each class is 60 minutes: warm-up (10 min), skill/strength work (15 min), the WOD (15-25 min), and cool-down (10 min).' },
      { q: 'What should I bring?', a: 'Comfortable workout clothes, training shoes, a water bottle, and a positive attitude. Wrist wraps are recommended.' },
    ],
    hours: '6:00 AM – 10:00 PM',
    capacity: '20 athletes per class',
  },
  {
    slug: 'yoga-studio',
    name: 'Yoga Studio',
    icon: 'Flower2',
    tagline: 'Find your inner balance',
    heroImage: 'https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?auto=compress&cs=tinysrgb&w=1920',
    gallery: [
      'https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3822902/pexels-photo-3822902.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3822622/pexels-photo-3822622.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    longDescription: 'Step into serenity. Our Yoga Studio is a 2,000 sq ft tranquil space with natural light, bamboo flooring, and ambient sound systems. Offering Hatha, Vinyasa, Ashtanga, Yin, and Restorative yoga, as well as guided meditation sessions — this is your sanctuary to stretch, breathe, and restore.',
    equipment: [
      { name: 'Manduka Pro Mats', detail: '20 premium mats provided, or bring your own' },
      { name: 'Yoga Props', detail: 'Blocks, straps, bolsters, and blankets available' },
      { name: 'Wall Ropes', detail: 'Iyengar-style rope wall for supported poses' },
      { name: 'Ambient Sound System', detail: 'Calming audio with nature sounds and guided tracks' },
      { name: 'Air Purification', detail: 'HEPA-filtered air for clean breathing environment' },
    ],
    benefits: [
      'Improved flexibility and joint mobility',
      'Stress reduction and mental clarity',
      'Better posture and core stability',
      'Enhanced breathing and lung capacity',
      'Mind-body connection and mindfulness',
    ],
    safety: [
      'Inform the instructor of any injuries or conditions before class',
      'Never force a pose — respect your body\'s limits',
      'Use props for support — they are not a sign of weakness',
      'Practise barefoot or with grip socks for stability',
      'Avoid heavy meals 2 hours before practice',
    ],
    trainerRecommendation: {
      name: 'Sneha Patel',
      role: 'Yoga & Pilates Master',
      image: 'https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?auto=compress&cs=tinysrgb&w=600',
      quote: 'Yoga is not about touching your toes. It is about what you learn on the way down. Breathe, move, and let go.',
    },
    faqs: [
      { q: 'Do I need to bring my own mat?', a: 'No, we provide premium Manduka mats. However, many regular practitioners prefer to bring their own for hygiene and comfort.' },
      { q: 'What style of yoga should I start with?', a: 'Hatha or Yin yoga are excellent for beginners. They are slower-paced and focus on alignment. Vinyasa is more dynamic and better suited once you are comfortable with basic poses.' },
      { q: 'Are there ladies-only sessions?', a: 'Yes. We offer ladies-only yoga sessions on Tuesday and Thursday mornings at 9 AM.' },
    ],
    hours: '6:00 AM – 9:00 PM',
    capacity: '25 mats',
  },
  {
    slug: 'zumba-studio',
    name: 'Zumba Studio',
    icon: 'Music',
    tagline: 'Dance your way to fitness',
    heroImage: 'https://images.pexels.com/photos/8411303/pexels-photo-8411303.jpeg?auto=compress&cs=tinysrgb&w=1920',
    gallery: [
      'https://images.pexels.com/photos/8411303/pexels-photo-8411303.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3768512/pexels-photo-3768512.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    longDescription: 'Turn your workout into a party. Our Zumba Studio features a 2,500 sq ft sprung wooden floor, immersive sound system, and LED mood lighting. With Zumba, Bokwa, and dance-fitness classes running daily, this is where cardio meets celebration. No experience needed — just bring your energy.',
    equipment: [
      { name: 'Sprung Wood Floor', detail: 'Professional dance floor with shock absorption' },
      { name: 'Immersive Sound System', detail: 'JBL professional speakers with bass you can feel' },
      { name: 'LED Mood Lighting', detail: 'Customisable lighting to match class energy' },
      { name: 'Mirror Wall', detail: 'Full-length mirrors across the studio for form checking' },
      { name: 'Cooling System', detail: 'High-capacity air conditioning for intense sessions' },
    ],
    benefits: [
      'High calorie burn — up to 600 kcal per session',
      'Improved coordination and rhythm',
      'Stress relief through music and movement',
      'Social and fun — never feels like a workout',
      'All fitness levels welcome',
    ],
    safety: [
      'Wear clean, non-marking indoor shoes with good grip',
      'Stay hydrated — bring a water bottle',
      'Start at the back if you are new — follow the instructor',
      'Inform the instructor of any knee or back issues',
      'Pace yourself — take breaks when needed',
    ],
    trainerRecommendation: {
      name: 'Priya Sharma',
      role: 'Zumba & Dance Fitness',
      image: 'https://images.pexels.com/photos/8411303/pexels-photo-8411303.jpeg?auto=compress&cs=tinysrgb&w=600',
      quote: 'If you are moving, you are doing it right. Zumba is about joy, not perfection. Come dance with us and the fitness will follow.',
    },
    faqs: [
      { q: 'Do I need dance experience?', a: 'Not at all. Zumba is designed for everyone. The moves are simple and repetitive — you will pick them up within the first class.' },
      { q: 'What should I wear?', a: 'Comfortable workout clothes and clean indoor training shoes. Avoid heavy jewellery.' },
      { q: 'How many calories can I burn?', a: 'A typical 45-minute Zumba session burns between 400-600 calories depending on intensity and body weight.' },
    ],
    hours: '7:00 AM – 9:00 PM',
    capacity: '30 participants',
  },
  {
    slug: 'steam-room',
    name: 'Steam Room',
    icon: 'Waves',
    tagline: 'Breathe in the warmth',
    heroImage: 'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1920',
    gallery: [
      'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3997983/pexels-photo-3997983.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    longDescription: 'Unwind in our luxury steam rooms — tiled in Italian marble with ambient lighting and eucalyptus-infused steam. The moist heat opens pores, soothes muscles, and promotes deep relaxation. Perfect post-workout recovery or a standalone wellness ritual.',
    equipment: [
      { name: 'Marble Steam Chambers', detail: '2 private rooms seating 8 each' },
      { name: 'Eucalyptus Infusion', detail: 'Aromatherapy essential oils for respiratory wellness' },
      { name: 'Ambient Lighting', detail: 'Dimmable chromotherapy lighting for relaxation' },
      { name: 'Temperature Control', detail: 'Maintained at 43-46°C with 100% humidity' },
      { name: 'Anti-Slip Flooring', detail: 'Heated marble floors with textured anti-slip finish' },
    ],
    benefits: [
      'Deep muscle relaxation and tension relief',
      'Improved circulation and skin detoxification',
      'Respiratory relief — eucalyptus clears sinuses',
      'Stress reduction and mental relaxation',
      'Post-workout recovery acceleration',
    ],
    safety: [
      'Limit sessions to 10-15 minutes at a time',
      'Hydrate before and after — avoid alcohol use',
      'Exit immediately if you feel lightheaded',
      'Not suitable for pregnant women or those with heart conditions — consult your doctor',
      'Shower before entering for hygiene',
    ],
    trainerRecommendation: {
      name: 'Ananya Iyer',
      role: 'Nutrition & Wellness Coach',
      image: 'https://images.pexels.com/photos/3768512/pexels-photo-3768512.jpeg?auto=compress&cs=tinysrgb&w=600',
      quote: 'Recovery is where the magic happens. Ten minutes in the steam room after a workout reduces muscle soreness and helps your body rebuild stronger.',
    },
    faqs: [
      { q: 'How long should I stay in the steam room?', a: '10-15 minutes per session. Take a break, cool down, and you can re-enter if desired. Do not exceed 30 minutes total.' },
      { q: 'Can I use the steam room every day?', a: 'Yes, daily use is safe for healthy individuals. Listen to your body and stay hydrated.' },
      { q: 'Is the steam room included in my membership?', a: 'Steam room access is included with Pro and Elite memberships. Starter members can access it with a day pass.' },
    ],
    hours: '6:00 AM – 10:00 PM',
    capacity: '8 per room',
  },
  {
    slug: 'sauna',
    name: 'Sauna',
    icon: 'Thermometer',
    tagline: 'Traditional Finnish recovery',
    heroImage: 'https://images.pexels.com/photos/3997983/pexels-photo-3997983.jpeg?auto=compress&cs=tinysrgb&w=1920',
    gallery: [
      'https://images.pexels.com/photos/3997983/pexels-photo-3997983.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    longDescription: 'Experience authentic Finnish dry-heat sauna therapy. Our cedar-lined sauna reaches 80-90°C with low humidity, promoting deep-tissue relaxation, toxin release through sweating, and cardiovascular conditioning. The dry heat complements the steam room for a complete contrast-therapy protocol.',
    equipment: [
      { name: 'Cedar Wood Sauna', detail: 'Authentic Finnish sauna seating 10' },
      { name: 'Electric Sauna Stones', detail: 'Harvia heater with optional water pour for steam burst' },
      { name: 'Tiered Seating', detail: 'Upper and lower benches for different heat intensities' },
      { name: 'Temperature Control', detail: 'Maintained at 80-90°C with 10-20% humidity' },
      { name: 'Ventilation System', detail: 'Continuous fresh-air exchange for comfort' },
    ],
    benefits: [
      'Deep sweating for toxin release',
      'Cardiovascular conditioning — heart rate rises to 120-150 bpm',
      'Muscle recovery and reduced DOMS',
      'Improved sleep quality',
      'Skin rejuvenation through pore cleansing',
    ],
    safety: [
      'Limit sessions to 15-20 minutes',
      'Never use the sauna under the influence of alcohol or drugs',
      'Stay hydrated — drink water before and after',
      'Not suitable for those with uncontrolled blood pressure or heart conditions',
      'Sit on a towel for hygiene',
    ],
    trainerRecommendation: {
      name: 'Arjun Reddy',
      role: 'Head Strength Coach',
      image: 'https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&w=600',
      quote: 'After a heavy lifting session, 15 minutes in the sauna followed by a cool shower reduces inflammation and speeds recovery. It is a game-changer for serious lifters.',
    },
    faqs: [
      { q: 'What is the difference between the steam room and sauna?', a: 'The steam room uses moist heat at 43-46°C with 100% humidity, while the sauna uses dry heat at 80-90°C with low humidity. Both offer recovery benefits — try alternating for contrast therapy.' },
      { q: 'Can I pour water on the sauna stones?', a: 'Yes, a small ladle of water on the stones creates a pleasant steam burst. Do not pour more than one ladle at a time.' },
      { q: 'Is the sauna included in my membership?', a: 'Sauna access is included with Pro and Elite memberships. Starter members can access it with a day pass.' },
    ],
    hours: '6:00 AM – 10:00 PM',
    capacity: '10 seats',
  },
  {
    slug: 'lockers',
    name: 'Lockers',
    icon: 'Lock',
    tagline: 'Secure your belongings',
    heroImage: 'https://images.pexels.com/photos/3807329/pexels-photo-3807329.jpeg?auto=compress&cs=tinysrgb&w=1920',
    gallery: [
      'https://images.pexels.com/photos/3807329/pexels-photo-3807329.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    longDescription: 'Your peace of mind matters. Our locker room features 400+ spacious biometric-access lockers across all branches. Each locker is ventilated, phone-charging equipped, and large enough for a gym bag, laptop, and valuables. Towels and fresh linens are provided at no extra cost.',
    equipment: [
      { name: 'Biometric Lockers', detail: '400+ units with fingerprint access across all branches' },
      { name: 'USB Charging Ports', detail: 'Built-in USB-A and USB-C charging in every locker' },
      { name: 'Ventilation System', detail: 'Active airflow to prevent odour and moisture' },
      { name: 'Towel Service', detail: 'Fresh bath and hand towels provided at the front desk' },
      { name: 'Valuable Safe-Boxes', detail: 'Small secure boxes for jewellery and electronics' },
    ],
    benefits: [
      'Biometric security — no keys or cards to lose',
      'Spacious enough for bags, laptops, and valuables',
      'Built-in charging for phones and devices',
      'Fresh towel service included',
      'Available at all branches with your membership',
    ],
    safety: [
      'Register your fingerprint at the front desk on your first visit',
      'Do not share locker access with others',
      'Report any malfunctioning lockers to staff immediately',
      'Remove all belongings after your session — overnight storage not available',
      'Valuable safe-boxes are available at the front desk for high-value items',
    ],
    trainerRecommendation: {
      name: 'Sneha Patel',
      role: 'Yoga & Pilates Master',
      image: 'https://images.pexels.com/photos/3823039/pexels-photo-3823039.jpeg?auto=compress&cs=tinysrgb&w=600',
      quote: 'Knowing your belongings are secure lets you focus fully on your practice. The biometric lockers are seamless — just place your finger and go.',
    },
    faqs: [
      { q: 'How do I access my locker?', a: 'Lockers use fingerprint authentication. Register your fingerprint at the front desk on your first visit, then simply scan to open your assigned locker.' },
      { q: 'Can I use a locker at any branch?', a: 'Yes. Your fingerprint is registered across all four branches. Any available locker can be assigned at the front desk.' },
      { q: 'Are towels included?', a: 'Yes. Fresh bath and hand towels are provided at the front desk at no additional cost for all members.' },
    ],
    hours: '5:00 AM – 11:00 PM',
    capacity: '400+ lockers',
  },
  {
    slug: 'showers',
    name: 'Showers',
    icon: 'ShowerHead',
    tagline: 'Refresh and revive',
    heroImage: 'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=1920',
    gallery: [
      'https://images.pexels.com/photos/3997991/pexels-photo-3997991.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3807329/pexels-photo-3807329.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    longDescription: 'Our premium shower facilities feature rain-fall showerheads, complimentary organic toiletries, and heated floors. With 24 private shower cubicles per branch, you will never wait long. Fresh towels, hair dryers, and grooming stations are all included.',
    equipment: [
      { name: 'Rainfall Showerheads', detail: '24 private cubicles with overhead rainfall and handheld wand' },
      { name: 'Organic Toiletries', detail: 'Shampoo, conditioner, body wash, and lotion — paraben-free' },
      { name: 'Heated Floors', detail: 'Underfloor heating for comfort in all seasons' },
      { name: 'Hair Dryer Stations', detail: 'Professional-grade dryers with mirrors and grooming counter' },
      { name: 'Fresh Towels', detail: 'Bath and hand towels provided at no extra cost' },
    ],
    benefits: [
      '24 private cubicles — minimal wait time',
      'Premium rainfall shower experience',
      'Complimentary organic toiletries',
      'Heated floors and professional hair dryers',
      'Cleaned and sanitised after every use',
    ],
    safety: [
      'Use the provided non-slip mats in shower cubicles',
      'Dispose of used towels in the designated bins',
      'Do not leave personal toiletries in the cubicles',
      'Wear flip-flops for hygiene in communal areas',
      'Report any maintenance issues to staff immediately',
    ],
    trainerRecommendation: {
      name: 'Priya Sharma',
      role: 'Zumba & Dance Fitness',
      image: 'https://images.pexels.com/photos/8411303/pexels-photo-8411303.jpeg?auto=compress&cs=tinysrgb&w=600',
      quote: 'After a sweaty Zumba session, the rainfall showers feel incredible. It is the perfect way to transition from workout mode back to your day.',
    },
    faqs: [
      { q: 'Do I need to bring my own towel?', a: 'No. Fresh towels are provided at the front desk. Simply return used towels to the designated bins after your shower.' },
      { q: 'Are the showers private?', a: 'Yes. All 24 shower cubicles are fully private with lockable doors.' },
      { q: 'Are toiletries provided?', a: 'Yes. We provide organic shampoo, conditioner, body wash, and lotion. Hair dryers are available at the grooming stations.' },
    ],
    hours: '5:00 AM – 11:00 PM',
    capacity: '24 cubicles',
  },
  {
    slug: 'parking',
    name: 'Parking',
    icon: 'Car',
    tagline: 'Park with ease',
    heroImage: 'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=1920',
    gallery: [
      'https://images.pexels.com/photos/3807277/pexels-photo-3807277.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/28080/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/4219659/pexels-photo-4219659.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    longDescription: 'All FitSphere Pro branches offer ample, secure, well-lit parking — free for all members and guests. With 80+ bays per branch, CCTV surveillance, and 24/7 security personnel, your vehicle is safe while you train. Dedicated EV charging stations are available at our Jubilee Hills and Gachibowli branches.',
    equipment: [
      { name: 'Parking Bays', detail: '80+ spaces per branch, including accessible spots' },
      { name: 'CCTV Surveillance', detail: '24/7 monitored cameras covering all parking areas' },
      { name: 'EV Charging Stations', detail: '4 Type-2 chargers at Jubilee Hills and Gachibowli' },
      { name: 'Security Personnel', detail: 'On-site guards during all operating hours' },
      { name: 'LED Lighting', detail: 'Full LED illumination for safety at all hours' },
    ],
    benefits: [
      'Free parking for all members and guests',
      '80+ bays — always find a spot',
      '24/7 CCTV and on-site security',
      'EV charging at select branches',
      'Well-lit and accessible parking design',
    ],
    safety: [
      'Lock your vehicle and do not leave valuables visible',
      'Use designated accessible spots only if you hold a valid permit',
      'Follow the 10 km/h speed limit in the parking area',
      'Report suspicious activity to security personnel',
      'EV charging bays are for charging only — move your vehicle once charged',
    ],
    trainerRecommendation: {
      name: 'Rajesh Kumar',
      role: 'HIIT & Boxing Coach',
      image: 'https://images.pexels.com/photos/703012/pexels-photo-703012.jpeg?auto=compress&cs=tinysrgb&w=600',
      quote: 'Free, secure parking means zero stress before your workout. Drive in, park, and get straight to training. It is one of the most underrated member benefits.',
    },
    faqs: [
      { q: 'Is parking free for members?', a: 'Yes. Parking is completely free for all members and their guests at every branch. No validation or ticket required.' },
      { q: 'Can I charge my electric vehicle?', a: 'EV charging is available at our Jubilee Hills and Gachibowli branches. There are 4 Type-2 chargers at each location.' },
      { q: 'Is the parking area secure at night?', a: 'Yes. All parking areas have 24/7 CCTV surveillance and on-site security guards during all operating hours.' },
    ],
    hours: '24/7',
    capacity: '80+ bays',
  },
  {
    slug: 'wifi',
    name: 'Wi-Fi',
    icon: 'Wifi',
    tagline: 'Stay connected',
    heroImage: 'https://images.pexels.com/photos/4219659/pexels-photo-4219659.jpeg?auto=compress&cs=tinysrgb&w=1920',
    gallery: [
      'https://images.pexels.com/photos/4219659/pexels-photo-4219659.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3761262/pexels-photo-3761262.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    longDescription: 'High-speed fibre internet is available throughout every FitSphere Pro facility. Stream your workout playlist, follow along with fitness apps, or catch up on emails at the café — all at no extra cost. Our enterprise-grade network handles 500+ concurrent devices with seamless roaming.',
    equipment: [
      { name: 'Fibre Backbone', detail: '1 Gbps symmetric fibre at every branch' },
      { name: 'Enterprise Wi-Fi 6', detail: 'Cisco Meraki access points with seamless roaming' },
      { name: 'Guest Network', detail: 'Isolated guest SSID for member devices' },
      { name: 'Content Filtering', detail: 'Family-safe browsing with malware protection' },
      { name: 'Coverage', detail: '100% indoor coverage including locker rooms and studios' },
    ],
    benefits: [
      'Free, unlimited high-speed internet for all members',
      'Stream music, videos, and fitness apps without buffering',
      'Seamless roaming — no reconnection between areas',
      'Enterprise-grade security and malware protection',
      'Works in every corner of the facility',
    ],
    safety: [
      'Connect to the "FitSphere-Guest" network — password is at the front desk',
      'Use a VPN when accessing sensitive accounts on public Wi-Fi',
      'Do not download large files during peak hours to keep the network fast for everyone',
      'Report connectivity issues to the front desk',
      'The network is for browsing and streaming — not for illegal downloads',
    ],
    trainerRecommendation: {
      name: 'Vikram Singh',
      role: 'CrossFit Level 3 Trainer',
      image: 'https://images.pexels.com/photos/1552103/pexels-photo-1552103.jpeg?auto=compress&cs=tinysrgb&w=600',
      quote: 'I stream my WOD timers and music through the gym Wi-Fi every class. The speed and coverage are flawless — even in the CrossFit box at the far end of the building.',
    },
    faqs: [
      { q: 'How do I connect to the Wi-Fi?', a: 'Select the "FitSphere-Guest" network on your device. The current password is displayed at the front desk and in the locker rooms.' },
      { q: 'Is there a data limit?', a: 'No. The Wi-Fi is unlimited for all members. We do ask that you avoid large downloads during peak hours.' },
      { q: 'Is the Wi-Fi secure?', a: 'The guest network is isolated from our internal systems and has content filtering and malware protection. We still recommend using a VPN for sensitive activities.' },
    ],
    hours: '24/7',
    capacity: '500+ devices',
  },
  {
    slug: 'healthy-cafe',
    name: 'Healthy Café',
    icon: 'Coffee',
    tagline: 'Fuel your fitness',
    heroImage: 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=1920',
    gallery: [
      'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3768512/pexels-photo-3768512.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/4219659/pexels-photo-4219659.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    longDescription: 'Our in-house Healthy Café serves fresh smoothies, protein shakes, cold-pressed juices, salads, wraps, and post-workout meals — all made to order with locally sourced ingredients. Members get a 10-30% discount depending on membership tier. The perfect way to refuel after a session.',
    equipment: [
      { name: 'Cold-Pressed Juice Bar', detail: 'Fresh-pressed juices and smoothies made to order' },
      { name: 'Protein Shake Station', detail: 'Custom shakes with whey, plant protein, and superfood add-ons' },
      { name: 'Salad & Wrap Counter', detail: 'Build-your-own salads and wraps with fresh ingredients' },
      { name: 'Espresso Bar', detail: 'Specialty coffee and pre-workout espresso shots' },
      { name: 'Seating Area', detail: '40-seat lounge with charging ports and Wi-Fi' },
    ],
    benefits: [
      'Fresh, made-to-order post-workout meals',
      'Member discount — 10% to 30% off',
      'Nutritionist-approved menu options',
      'Protein shakes customised to your goals',
      'Relaxing lounge to unwind after training',
    ],
    safety: [
      'Inform café staff of any food allergies before ordering',
      'Allergen information is displayed at the counter',
      'Meals are prepared in a facility that handles nuts, dairy, and gluten',
      'Consume perishable items within 2 hours of purchase',
      'Use the provided trays and return them to the collection point',
    ],
    trainerRecommendation: {
      name: 'Ananya Iyer',
      role: 'Nutrition & Wellness Coach',
      image: 'https://images.pexels.com/photos/3768512/pexels-photo-3768512.jpeg?auto=compress&cs=tinysrgb&w=600',
      quote: 'Post-workout nutrition is critical. A protein shake within 30 minutes of training, followed by a balanced meal within 2 hours, maximises muscle recovery and growth.',
    },
    faqs: [
      { q: 'What are the member discounts?', a: 'Starter members get 10% off, Pro members 20% off, and Elite members 30% off all café items. Discounts are applied automatically with your membership card.' },
      { q: 'Do you have vegan options?', a: 'Yes. We offer plant-based protein shakes, vegan salads, and dairy-free smoothies. Our menu is clearly labelled for dietary preferences.' },
      { q: 'Can I pre-order my post-workout meal?', a: 'Yes. Order through the FitSphere app before your session and your meal will be ready when you finish. No waiting.' },
    ],
    hours: '6:30 AM – 9:30 PM',
    capacity: '40 seats',
  },
  {
    slug: 'supplement-store',
    name: 'Supplement Store',
    icon: 'Package',
    tagline: 'Premium nutrition at member prices',
    heroImage: 'https://images.pexels.com/photos/3761262/pexels-photo-3761262.jpeg?auto=compress&cs=tinysrgb&w=1920',
    gallery: [
      'https://images.pexels.com/photos/3761262/pexels-photo-3761262.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/4219659/pexels-photo-4219659.jpeg?auto=compress&cs=tinysrgb&w=1200',
    ],
    longDescription: 'Our Supplement Store stocks premium whey proteins, creatine, BCAAs, multivitamins, pre-workouts, and fitness gear — all at member-exclusive prices. Our staff can help you choose the right supplements for your goals, with free nutrition consultations for Elite members.',
    equipment: [
      { name: 'Protein Powders', detail: 'Whey isolate, casein, plant protein, and mass gainers' },
      { name: 'Performance Supplements', detail: 'Creatine, BCAAs, pre-workouts, and electrolytes' },
      { name: 'Vitamins & Minerals', detail: 'Multivitamins, omega-3, vitamin D3, and zinc' },
      { name: 'Fitness Gear', detail: 'Lifting belts, gloves, straps, resistance bands, and foam rollers' },
      { name: 'Recovery Products', detail: 'Epsom salts, massage balls, and compression sleeves' },
    ],
    benefits: [
      'Member-exclusive pricing — 10% to 30% off retail',
      'Only certified, lab-tested supplement brands',
      'Free nutrition consultation for Elite members',
      'Convenient in-club location — no separate trip',
      'Expert staff to guide your supplement choices',
    ],
    safety: [
      'Consult a healthcare professional before starting any supplement regimen',
      'Check ingredient labels for allergens',
      'Do not exceed recommended dosages on product labels',
      'Store supplements as directed — away from heat and moisture',
      'Supplements are not a substitute for a balanced diet',
    ],
    trainerRecommendation: {
      name: 'Arjun Reddy',
      role: 'Head Strength Coach',
      image: 'https://images.pexels.com/photos/4753986/pexels-photo-4753986.jpeg?auto=compress&cs=tinysrgb&w=600',
      quote: 'Supplements complement — they do not replace — good nutrition. Start with whey protein and creatine. Everything else is optional depending on your goals.',
    },
    faqs: [
      { q: 'What brands do you carry?', a: 'We stock certified brands including Optimum Nutrition, MyProtein, MuscleTech, Dymatize, and Ultimate Nutrition. All products are lab-tested and authentic.' },
      { q: 'Can I return a product?', a: 'Unopened products can be returned within 7 days with the receipt. Opened items are non-returnable for safety and hygiene reasons.' },
      { q: 'Do you offer supplement consultations?', a: 'Yes. Elite members get free supplement consultations. Pro and Starter members can book a consultation for Rs. 499, which is adjusted against any purchase.' },
    ],
    hours: '7:00 AM – 10:00 PM',
    capacity: '200+ products',
  },
];

export function getFacilityDetailBySlug(slug: string): FacilityDetail | undefined {
  return facilityDetails.find((f) => f.slug === slug);
}

export function getFacilityDetailByName(name: string): FacilityDetail | undefined {
  return facilityDetails.find((f) => f.name === name);
}
