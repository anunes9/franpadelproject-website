import {
  Globe,
  Users,
  Award,
  Briefcase,
  Zap,
  Trophy,
  Heart,
} from 'lucide-react'
import { ServiceItem } from './types'

export const NAV_LINKS = [
  {
    name: 'Academy',
    href: 'https://app.franpadelproject.com/',
    target: '_blank',
  },
  { name: 'IBE', href: '/ibe-2027' },
]

export const CLINICS: ServiceItem[] = [
  {
    title: 'IBERIAN PADEL EXPERIENCE',
    description:
      'If you would like to have an intensive padel experience in Spain, in an academy that works as a complement to the method applied in the training center, then get 8 to 16 people together to embark on this adventure.',
    features: [
      'Intensive experience in Spain',
      'Groups of 8 to 16 people',
      'Complementary methodology',
    ],
    icon: <Globe className='w-10 h-10' />,
  },
  {
    title: 'TRAIN AS A PRO',
    description:
      'A product aimed at all social players who want to live a five-day experience, with padel training routines, physical training, games and coaching sessions focusing on technical, tactical and technical-tactical analysis, identical to a professional player.',
    features: [
      '5-Day Experience',
      'Training Routines',
      'Physical Training',
      'Tech/Tac Analysis',
    ],
    icon: <Zap className='w-10 h-10' />,
  },
  {
    title: 'MASTER CLINIC EVOLUTION',
    description:
      'An international segment training product that brings together players, coaches and physical trainers, both foreign and national, in the application of the method applied in the training center in the transmission of technical, tactical and physical knowledge.',
    features: [
      'International Segment',
      'Coaches & Trainers',
      'Knowledge Transmission',
    ],
    icon: <Users className='w-10 h-10' />,
  },
  {
    title: 'PADEL WONDERLAND',
    description:
      'An event that recreates an environment characteristic of professional padel within a host club with the reception of national and international players, coaches and physical trainers. Technical and tactical talks, autograph sessions, padel games and training sessions.',
    features: [
      'Pro Environment',
      'Talks & Autographs',
      'Social & Pro Segments',
    ],
    icon: <Award className='w-10 h-10' />,
  },
  {
    title: 'MASTER CLINIC',
    description:
      'Training product of national segment that seeks to make known the method applied in the training center with elements belonging to the technical team of Fran Padel Project to clubs with the ambition of knowing our perspective on padel.',
    features: ['National Segment', 'Technical Team', 'Club Partnerships'],
    icon: <Trophy className='w-10 h-10' />,
  },
  {
    title: 'PADEL COMPANY BIG DAY',
    description:
      'A training activity aimed at companies with an interest in promoting team building activities among their employees with padel playing a prominent role in promoting skills related to working in groups, effective communication, and managing emotions.',
    features: ['Team Building', 'Communication Skills', 'Emotional Management'],
    icon: <Briefcase className='w-10 h-10' />,
  },
  {
    title: 'PLAY LIKE A PRO',
    description:
      'A product that promotes an experience for those interested in sharing a padel court as an opponent and partner of a professional player during a 1-hour game with a 20-minute rotation in each role.',
    features: ['Play with Pros', '1-Hour Game', 'Rotation System'],
    icon: <Heart className='w-10 h-10' />,
  },
]

export const BIO_DATA = {
  name: 'FRANCISCO FREITAS',
  titles: [
    'Founder FRAN Padel Project',
    'Founder FRAN Methodology',
    'Head Coach',
  ],
  experience: [
    'Horácio Alvarez Clementi ("HAC") Ambassador (2019 - 2022)',
    'Technical Coach & Sparring in Horácio Alvarez Clementi "WPT" Team 2015-2021',
    'Worked with: Augustin Tapia, Lucas Bergamini, Lucas Campagnolo, Matiaz Diaz, Carolina Navarro',
    '+ 50 Clinics and Courses: Portugal, Spain, Angola, Sweden, Netherlands',
  ],
  education: ['Psychology Degree in ISPA University', 'Grade I & II from IPDJ'],
  coached: [
    'Afonso Fazendeiro (2022-2023)',
    'Constança Gorito (2022-2024)',
    'Bernardo Monteiro (2021-2023)',
    'Martim Silva (2022-2023)',
    'Plínio Ferrão (2021-2023)',
    'Sofia Formigal (2023-2024)',
  ],
}

export const WORLD_LOCATIONS = [
  { name: 'Valencia', country: 'Spain', products: ['Master Clinic'] },
  { name: 'Madrid', country: 'Spain', products: ['Iberian Padel Experience'] },
  { name: 'Vaspy', country: 'Sweden', products: ['Master Clinic'] },
  { name: 'Amsterdam', country: 'Netherlands', products: ['Master Clinic'] },
  {
    name: 'Talatona',
    country: 'Angola',
    products: ['Master Clinic', 'Fran Methodology'],
  },
  {
    name: 'Lisbon',
    country: 'Portugal',
    products: ['Padel Wonderland', 'Master Clinic', 'Master Clinic Evolution'],
  },
  { name: 'Azores', country: 'Portugal', products: ['Fran Methodology'] },
]

export interface Sponsor {
  name: string
  logo: string
  url: string
}

export const SPONSORS: Sponsor[] = [
  {
    name: 'Cork',
    logo: '/assets/cork.png',
    url: 'https://www.corkpadel.com/en/',
  },
  {
    name: 'DFL',
    logo: '/assets/DFL.png',
    url: 'https://www.instagram.com/dfl.selectedmeat/',
  },
  {
    name: 'Proframe',
    logo: '/assets/proframe.png',
    url: 'https://www.instagram.com/pro.frame_/',
  },
  {
    name: 'AN',
    logo: '/assets/an-logo-color.svg',
    url: 'https://anunes9.github.io/me/',
  },
]

export const IBE_GALLERY_IMAGES: string[] = [
  'IBE/ABRIL_DIA_1/FP_IBE2026_abril-1.jpg',
  'IBE/ABRIL_DIA_1/FP_IBE2026_abril-2.jpg',
  'IBE/ABRIL_DIA_1/FP_IBE2026_abril-4.jpg',
  'IBE/ABRIL_DIA_1/FP_IBE2026_abril-35.jpg',
  'IBE/ABRIL_DIA_2/FP_IBE2026_abril-9.jpg',
  'IBE/ABRIL_DIA_2/FP_IBE2026_abril-21.jpg',
  'IBE/ABRIL_DIA_2/FP_IBE2026_abril-49.jpg',
  'IBE/ABRIL_DIA_2/FP_IBE2026_abril-32.jpg',
]

// ── Iberian Padel Experience editions ──
export interface IBESession {
  /** ISO date (YYYY-MM-DD) or month (YYYY-MM) when exact dates are not yet known */
  startDate: string
  endDate: string
  /** Exact dates confirmed? When false the UI shows "dates TBA" */
  datesConfirmed: boolean
}

export interface IBEEdition {
  year: number
  path: string
  partner: string
  venue: { name: string; locality: string; country: string }
  sessions: IBESession[]
}

export const IBE_EDITIONS: Record<'2026' | '2027', IBEEdition> = {
  '2026': {
    year: 2026,
    path: '/ibe-2026',
    partner: 'CEPAC',
    venue: { name: 'Madrid', locality: 'Madrid', country: 'ES' },
    sessions: [
      { startDate: '2026-04', endDate: '2026-04', datesConfirmed: false },
      { startDate: '2026-09', endDate: '2026-09', datesConfirmed: false },
    ],
  },
  '2027': {
    year: 2027,
    path: '/ibe-2027',
    partner: 'Legend Padel Academy',
    venue: { name: 'Padel G24', locality: 'Madrid', country: 'ES' },
    // TODO: set exact dates (YYYY-MM-DD) and datesConfirmed: true once confirmed
    sessions: [{ startDate: '2027-04', endDate: '2027-04', datesConfirmed: false }],
  },
}

export const CURRENT_IBE_EDITION = IBE_EDITIONS['2027']

export type IBEFormat = '3d' | '4d'

export const IBE_2027_PRICING: {
  format: IBEFormat
  days: number
  padelSessions: number
  physicalSessions: number
  talks: number
  prices: { players: number; price: number }[]
}[] = [
  {
    format: '3d',
    days: 3,
    padelSessions: 6,
    physicalSessions: 1,
    talks: 1,
    prices: [
      { players: 8, price: 520.25 },
      { players: 12, price: 505.55 },
      { players: 16, price: 445.0 },
    ],
  },
  {
    format: '4d',
    days: 4,
    padelSessions: 8,
    physicalSessions: 2,
    talks: 1,
    prices: [
      { players: 8, price: 690.0 },
      { players: 12, price: 630.0 },
      { players: 16, price: 582.5 },
    ],
  },
]

export interface IBECoach {
  /** Key used for locale strings (`<id>-role`, `<id>-bullet-N`) */
  id: string
  name: string
  image: string
  bullets: number
}

export const IBE_2027_HEAD_COACHES: IBECoach[] = [
  { id: 'matias', name: 'Matías Díaz Sangiorgio', image: '/assets/ibe-2027/matias-diaz-sangiorgio.png', bullets: 0 },
  { id: 'cristian', name: 'Cristian Gutiérrez', image: '/assets/ibe-2027/cristian-gutierrez.png', bullets: 0 },
  { id: 'carlos', name: 'Carlos Pozzoni', image: '/assets/ibe-2027/carlos-pozzoni.jpg', bullets: 0 },
]

export const IBE_2027_ASSISTANT_COACHES: IBECoach[] = [
  { id: 'jaime', name: 'Jaime Garcés Díez', image: '/assets/ibe-2027/jaime-garces-diez.jpg', bullets: 3 },
  { id: 'candido', name: 'Cándido Alfaro', image: '/assets/ibe-2027/candido-alfaro.jpg', bullets: 3 },
  { id: 'mario', name: 'Mario Spinelli', image: '/assets/ibe-2027/mario-spinelli.jpg', bullets: 3 },
]

export const IBE_2027_HISTORIC_FIGURES = [
  { id: 'hac', name: 'Horácio Alvarez Clementi' },
  { id: 'malacalza', name: 'Gastón Malacalza' },
  { id: 'warrior', name: 'Matías Díaz Sangiorgio, “El Warrior”' },
]

export interface PartnerClub {
  name: string
  logo: string
  location: string
  url: string
}

export const PARTNER_CLUBS: PartnerClub[] = [
  {
    name: 'Premier Padel Club',
    logo: '/assets/premier-padel-banner.png',
    location: 'Talatona, Angola',
    url: 'https://www.instagram.com/padelclub.premier/',
  },
  {
    name: 'My Padel Center Mafra',
    logo: '/assets/mcp-banner.png',
    location: 'Mafra, Portugal',
    url: 'https://www.instagram.com/mypadelcentermafra/',
  },
  {
    name: 'Azores Padel Club',
    logo: '/assets/azores-banner.png',
    location: 'Azores, Portugal',
    url: 'https://www.instagram.com/azorespadelclub/',
  },
]
