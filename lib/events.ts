export type NeonColor = 'pink' | 'cyan' | 'yellow' | 'green' | 'orange' | 'purple'

export type GovEvent = {
  /** Must match the `shapeName` field in the GeoJSON */
  id: string
  /** Display label shown on the map / billboard */
  name: string
  color: NeonColor
  event: {
    title: string
    tagline: string
    venue: string
    date: string
    time: string
    price: string
    category: string
  }
}

/**
 * One headline premium summer event per Tunisian governorate.
 * `id` intentionally matches the geoBoundaries ADM1 `shapeName` values.
 */
export const GOV_EVENTS: GovEvent[] = [
  {
    id: 'Tunis',
    name: 'Tunis',
    color: 'pink',
    event: {
      title: 'Medina Neon Nights',
      tagline: 'Rooftop electronica over the old city',
      venue: 'Theatre Municipal Rooftop',
      date: 'Aug 15',
      time: '21:00',
      price: 'from 180 TND',
      category: 'Electronic',
    },
  },
  {
    id: 'Ariana',
    name: 'Ariana',
    color: 'cyan',
    event: {
      title: 'Aqua Glow Festival',
      tagline: 'Poolside house & sunset sets',
      venue: 'Ariana Riviera Club',
      date: 'Jul 26',
      time: '18:00',
      price: 'from 150 TND',
      category: 'House',
    },
  },
  {
    id: 'Ben Arous',
    name: 'Ben Arous',
    color: 'yellow',
    event: {
      title: 'Coast Bass Arena',
      tagline: 'Open-air bass & fireworks finale',
      venue: 'Radès Olympic Grounds',
      date: 'Aug 2',
      time: '20:30',
      price: 'from 120 TND',
      category: 'Bass',
    },
  },
  {
    id: 'Manouba',
    name: 'Manouba',
    color: 'green',
    event: {
      title: 'Palace Garden Rave',
      tagline: 'Historic gardens, modern beats',
      venue: 'Manouba Palace Lawns',
      date: 'Jul 30',
      time: '19:00',
      price: 'from 110 TND',
      category: 'Techno',
    },
  },
  {
    id: 'Bizerte',
    name: 'Bizerte',
    color: 'cyan',
    event: {
      title: 'Marina Sunset Sessions',
      tagline: 'Deep house on the northern harbor',
      venue: 'Vieux Port Marina',
      date: 'Aug 9',
      time: '17:30',
      price: 'from 160 TND',
      category: 'Deep House',
    },
  },
  {
    id: 'Nabeul',
    name: 'Nabeul',
    color: 'orange',
    event: {
      title: 'Hammamet Beach Blast',
      tagline: 'The flagship coastal summer stage',
      venue: 'Yasmine Beach Amphitheatre',
      date: 'Aug 16',
      time: '20:00',
      price: 'from 220 TND',
      category: 'Headliner',
    },
  },
  {
    id: 'Zaghouan',
    name: 'Zaghouan',
    color: 'purple',
    event: {
      title: 'Temple of Waters Live',
      tagline: 'Orchestral electronica at the aqueduct',
      venue: 'Roman Water Temple',
      date: 'Jul 24',
      time: '20:30',
      price: 'from 140 TND',
      category: 'Live',
    },
  },
  {
    id: 'Béja',
    name: 'Béja',
    color: 'green',
    event: {
      title: 'Green Hills Groove',
      tagline: 'Countryside disco under the stars',
      venue: 'Béja Wheatfields Stage',
      date: 'Aug 5',
      time: '19:30',
      price: 'from 95 TND',
      category: 'Disco',
    },
  },
  {
    id: 'Jendouba',
    name: 'Jendouba',
    color: 'pink',
    event: {
      title: 'Tabarka Jazz & Neon',
      tagline: 'Coral coast jazz meets synths',
      venue: 'Tabarka Fort Stage',
      date: 'Jul 27',
      time: '20:00',
      price: 'from 130 TND',
      category: 'Jazz',
    },
  },
  {
    id: 'El Kef',
    name: 'Le Kef',
    color: 'yellow',
    event: {
      title: 'Kasbah Skyline Set',
      tagline: 'Mountaintop fortress after-dark',
      venue: 'Kef Kasbah Terrace',
      date: 'Aug 12',
      time: '21:00',
      price: 'from 105 TND',
      category: 'Ambient',
    },
  },
  {
    id: 'Siliana',
    name: 'Siliana',
    color: 'orange',
    event: {
      title: 'Highland Fire Show',
      tagline: 'Fire performers & drum collective',
      venue: 'Jugurtha Tableland',
      date: 'Aug 7',
      time: '19:00',
      price: 'from 90 TND',
      category: 'Percussion',
    },
  },
  {
    id: 'Sousse',
    name: 'Sousse',
    color: 'pink',
    event: {
      title: 'Pearl Coast Mainstage',
      tagline: 'Superstar DJ residency weekend',
      venue: 'Port El Kantaoui Arena',
      date: 'Aug 14',
      time: '22:00',
      price: 'from 250 TND',
      category: 'Headliner',
    },
  },
  {
    id: 'Monastir',
    name: 'Monastir',
    color: 'cyan',
    event: {
      title: 'Ribat Laser Symphony',
      tagline: 'Laser mapping on the fortress walls',
      venue: 'Monastir Ribat',
      date: 'Aug 3',
      time: '21:30',
      price: 'from 170 TND',
      category: 'Audiovisual',
    },
  },
  {
    id: 'Mahdia',
    name: 'Mahdia',
    color: 'yellow',
    event: {
      title: 'Cap Africa Beach Club',
      tagline: 'Turquoise-water day party',
      venue: 'Mahdia Cap Marina',
      date: 'Jul 25',
      time: '15:00',
      price: 'from 140 TND',
      category: 'Day Party',
    },
  },
  {
    id: 'Kairouan',
    name: 'Kairouan',
    color: 'green',
    event: {
      title: 'Medina Sufi Electronica',
      tagline: 'Sacred city meets modern synth',
      venue: 'Aghlabid Basins',
      date: 'Aug 8',
      time: '20:00',
      price: 'from 125 TND',
      category: 'Fusion',
    },
  },
  {
    id: 'Kasserine',
    name: 'Kasserine',
    color: 'orange',
    event: {
      title: 'Chambi Peak Sessions',
      tagline: 'Highest stage in the country',
      venue: 'Mount Chambi Basecamp',
      date: 'Aug 10',
      time: '18:30',
      price: 'from 100 TND',
      category: 'Open Air',
    },
  },
  {
    id: 'Sidi Bouzid',
    name: 'Sidi Bouzid',
    color: 'purple',
    event: {
      title: 'Oasis Pulse',
      tagline: 'Desert-edge afro house',
      venue: 'Regueb Palm Grove',
      date: 'Aug 6',
      time: '19:00',
      price: 'from 85 TND',
      category: 'Afro House',
    },
  },
  {
    id: 'Sfax',
    name: 'Sfax',
    color: 'cyan',
    event: {
      title: 'Kerkennah Island Sound',
      tagline: 'Ferry-in island megaparty',
      venue: 'Kerkennah Lagoon Stage',
      date: 'Aug 13',
      time: '17:00',
      price: 'from 190 TND',
      category: 'Island',
    },
  },
  {
    id: 'Gafsa',
    name: 'Gafsa',
    color: 'yellow',
    event: {
      title: 'Oasis Mirage Festival',
      tagline: 'Mountain-oasis desert electronica',
      venue: 'Lalla Oasis Amphitheatre',
      date: 'Aug 11',
      time: '20:00',
      price: 'from 115 TND',
      category: 'Desert',
    },
  },
  {
    id: 'Tozeur',
    name: 'Tozeur',
    color: 'orange',
    event: {
      title: 'Star Wars Dunes Rave',
      tagline: 'Sunrise set among film-set dunes',
      venue: 'Ong Jmel Film Sets',
      date: 'Aug 17',
      time: '04:30',
      price: 'from 260 TND',
      category: 'Sunrise',
    },
  },
  {
    id: 'Kébili',
    name: 'Kébili',
    color: 'pink',
    event: {
      title: 'Douz Sahara Gateway',
      tagline: 'Camel-lit dunes & bass tents',
      venue: 'Douz Grand Erg',
      date: 'Aug 18',
      time: '19:30',
      price: 'from 175 TND',
      category: 'Sahara',
    },
  },
  {
    id: 'Gabès',
    name: 'Gabès',
    color: 'green',
    event: {
      title: 'Seaside Oasis Glow',
      tagline: 'Where the palms meet the tide',
      venue: 'Chenini Oasis Shore',
      date: 'Jul 29',
      time: '18:30',
      price: 'from 120 TND',
      category: 'Chillout',
    },
  },
  {
    id: 'Médenine',
    name: 'Médenine',
    color: 'purple',
    event: {
      title: 'Djerba Island Odyssey',
      tagline: 'The mega island closing party',
      venue: 'Djerba Midoun Beach',
      date: 'Aug 20',
      time: '21:00',
      price: 'from 240 TND',
      category: 'Closing',
    },
  },
  {
    id: 'Tataouine',
    name: 'Tataouine',
    color: 'orange',
    event: {
      title: 'Ksar Ghost Town Live',
      tagline: 'Ancient granaries, cinematic beats',
      venue: 'Ksar Ouled Soltane',
      date: 'Aug 19',
      time: '20:00',
      price: 'from 135 TND',
      category: 'Cinematic',
    },
  },
]

export const NEON_HEX: Record<NeonColor, string> = {
  pink: 'oklch(0.72 0.25 350)',
  cyan: 'oklch(0.83 0.16 195)',
  yellow: 'oklch(0.89 0.18 100)',
  green: 'oklch(0.82 0.2 150)',
  orange: 'oklch(0.76 0.2 45)',
  purple: 'oklch(0.68 0.22 300)',
}

export const eventById = new Map(GOV_EVENTS.map((g) => [g.id, g]))
