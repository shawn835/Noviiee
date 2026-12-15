import heroFarmImg from '../assets/images/hero-farm.jpg'
import poultryImg from '../assets/images/poultry.jpg'
import sheepImg from '../assets/images/sheep.jpg'
import meatGoatsImg from '../assets/images/meat-goats.jpg'
import dairyGoatsImg from '../assets/images/dairy-goats.jpg'
import hayBales from '../assets/images/hay-bales.jpg'
import slattedHouse from '../assets/images/slatted-house.jpg'
import poultryHouse from '../assets/images/poultry-coop.jpg'
import nappier from '../assets/images/nappier.jpg'
import boreholeImg from '../assets/images/borehole.jpg'


export const navLinks = [
  { id: 'overview', label: 'Overview' },
  { id: 'about', label: 'About Us' },
  { id: 'enterprises', label: 'Our Livestock' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'sustainability', label: 'Farm Standards' }
]

export const heroData = {
  companyName: 'Noviie Adventures Limited',
  location: 'Naivasha Sub-County, Nakuru County • Kenya',
  headline: 'Fresh Indigenous Poultry, Sheep & Goat Farming in Naivasha',
  subheadline:
    'Noviie Adventures Limited raises healthy indigenous Kienyeji chickens, meat sheep, meat goats, and dairy goats on 5–10 acres of borehole-irrigated pastureland.',
  farmBadge: 'Naivasha Farm Direct',
  farmHeadlineBadge: 'Poultry • Meat Sheep • Meat & Dairy Goats',
  farmNote: 'Supplying households, hotels, butcheries & livestock buyers',
  heroImage: heroFarmImg,
  heroImageAlt: 'Free-range indigenous poultry grazing on lush green pasture in Naivasha',
  highlights: [
    {
      icon: 'MapPin',
      value: '5–10 Acres',
      label: 'Dedicated grazing paddocks and on-farm fodder plots'
    },
    {
      icon: 'Droplets',
      value: 'Borehole Water',
      label: 'Reliable on-site water supply for year-round production'
    },
    {
      icon: 'Sprout',
      value: '4 Farm Units',
      label: 'Indigenous chicken, meat sheep, meat & dairy goats'
    },
    {
      icon: 'Users',
      value: 'Women & Youth Led',
      label: 'Kenyan agribusiness creating local rural employment'
    }
  ]
}

export const aboutData = {
  eyebrow: 'About Our Farm',
  title: 'Rooted in Naivasha, Led by Women & Youth',
  lead: 'Noviie Adventures Limited is a registered Kenyan agribusiness dedicated to ethical, commercial poultry and small-ruminant farming.',
  companyFacts: [
    {
      label: 'Registered Business',
      value: 'Noviie Adventures Limited (Kenya)',
      icon: 'Building2'
    },
    {
      label: 'Core Focus',
      value: 'Indigenous Poultry, Sheep & Goats',
      icon: 'Bird'
    },
    {
      label: 'Land & Water Base',
      value: '5–10 Acres Pastureland + Borehole',
      icon: 'LandPlot'
    },
    {
      label: 'Market Reach',
      value: 'Naivasha, Nakuru & Regional Buyers',
      icon: 'Award'
    }
  ],
  empowerment: {
    badge: 'Who We Are',
    heading: 'Majority Women & Youth Ownership',
    summary:
      'Owned and driven predominantly by women and youth (ages 18–35), our farm combines modern animal husbandry with sustainable land stewardship to supply quality farm produce and create local jobs.',
    pillars: [
      'Women-led farm operations and quality assurance',
      'Hands-on youth leadership in livestock & poultry husbandry',
      'Direct rural employment and partnerships with local agro-suppliers',
      'Quality breeding stock and knowledge sharing with neighbouring farmers'
    ]
  }
}

export const sustainabilityData = {
  eyebrow: 'How We Farm',
  title: 'Sustainable Practices & Animal Health Standards',
  lead: 'Healthy animals, clean water, and regenerative soil management ensure consistent, high-quality produce for our customers.',
  pillars: [
    {
      title: 'Environmental & Water Stewardship',
      icon: 'Leaf',
      points: [
        'Organic manure recycled directly into on-farm fodder and pasture plots',
        'Responsible borehole water management and efficient trough systems',
        'On-farm hay and fodder cultivation for balanced, natural nutrition',
        'Full compliance with Kenyan environmental and agricultural standards'
      ]
    },
    {
      title: 'Animal Health & Biosecurity',
      icon: 'ClipboardCheck',
      points: [
        'Strict vaccination schedules and routine veterinary supervision',
        'Ventilated, raised livestock housing and hygienic poultry coops',
        'Clean milk-handling and post-harvest hygiene protocols',
        'Detailed flock, herd, and breeding health records'
      ]
    }
  ],
  risks: [
    {
      risk: 'Herd & Flock Health',
      mitigation: 'Preventive vaccination programmes, regular vet checks, and strict biosecurity.'
    },
    {
      risk: 'Year-Round Water Supply',
      mitigation: 'Dedicated borehole infrastructure with elevated storage tanks and clean troughs.'
    },
    {
      risk: 'Consistent Nutrition',
      mitigation: 'On-farm Super Napier and hay conservation paired with balanced mineral feeds.'
    },
    {
      risk: 'Reliable Off-Take Supply',
      mitigation: 'Planned breeding and batch cycles for steady egg, milk, and meat availability.'
    },
    {
      risk: 'Climate Resilience',
      mitigation: 'Drought-tolerant fodder varieties and hardy indigenous livestock genetics.'
    },
    {
      risk: 'Quality & Traceability',
      mitigation: 'Structured farm logs tracking animal health, feed inputs, and batch quality.'
    }
  ]
}

export const partnerData = {
  eyebrow: 'Orders & Inquiries',
  title: 'Get in Touch With Noviie Adventures Limited',
  lead: 'Looking for farm-fresh indigenous eggs, quality chevon and mutton, dairy goat milk, or breeding stock? Reach out to our Naivasha farm team.',
  companyName: 'Noviie Adventures Limited',
  contact: {
    location: 'Naivasha Sub-County, Nakuru County, Kenya',
    email: 'noviieeadventures@gmail.com', // Replace with actual email
    phoneDisplay: '+254 722 380 138',     // Replace with actual phone
    whatsappNumber: '254722380138'        // Replace with actual WhatsApp (no +)
  },
  revenueStreams: [
    'Indigenous Kienyeji chickens',
    'Farm-fresh table eggs',
    'Meat sheep & chevon goats',
    'Quality breeding stock',
    'Fresh dairy goat milk',
    'Organic farm manure'
  ],
  targetBuyers:
    'Households, hotels, restaurants, butcheries, livestock traders, milk buyers & agricultural cooperatives.',
  partnershipTypes: [
    'Indigenous Chicken & Egg Order',
    'Sheep & Goat Meat Supply (Butchery / Hotel)',
    'Fresh Dairy Goat Milk Inquiry',
    'Breeding Stock Purchase',
    'General / Business Partnership Inquiry'
  ],
  whyUs: {
    badge: 'Farm-Direct Supply • Naivasha',
    heading: 'Why Source From Noviiee Farm?',
    points: [
      'Pasture-raised indigenous poultry, sheep, and goats fed on clean on-farm fodder',
      'Strict veterinary care and hygienic milk and poultry handling',
      'Flexible supply for both individual buyers and commercial hospitality/butchery orders'
    ]
  }
}




export const enterprisesData = {
  eyebrow: 'Integrated Farm Operations',
  title: 'Four Core Value Chains Supported by On-Farm Infrastructure',
  lead: 'Every enterprise is designed to complement the next—combining livestock and poultry production with self-reliant fodder and borehole water systems.',
  chains: [
    {
      id: 'poultry',
      tag: 'Value Chain 01',
      title: 'Indigenous Chicken Production',
      icon: 'Feather',
      image: poultryImg,
      imageAlt: 'Indigenous Kienyeji chickens in a clean poultry house',
      summary:
        'Scaling existing poultry operations through improved housing, biosecurity, and commercial brooding.',
      activities: [
        'Modern indigenous poultry housing & feeders/drinkers',
        'Quality Kienyeji breeding stock & brooding/incubation',
        'Routine vaccination, biosecurity & feed management',
        'Direct supply of table eggs and live birds'
      ]
    },
    {
      id: 'sheep',
      tag: 'Value Chain 02',
      title: 'Sheep Farming for Meat',
      icon: 'Layers',
      image: sheepImg,
      imageAlt: 'Healthy meat sheep grazing on green Naivasha pasture',
      summary:
        'Establishing a structured sheep-rearing unit focused on fast weight gain, breeding, and meat markets.',
      activities: [
        'Selection of healthy, adaptable breeding ewes & rams',
        'Dedicated raised/ventilated sheep housing & fencing',
        'Managed grazing paddocks and supplemental feeding',
        'Off-take agreements with local butcheries & traders'
      ]
    },
    {
      id: 'meat-goats',
      tag: 'Value Chain 03',
      title: 'Meat & Breeding Goats',
      icon: 'ShieldCheck',
      image: meatGoatsImg,
      imageAlt: 'Meat goats in a well-maintained farm enclosure',
      summary:
        'Building a resilient herd for prime chevon production and quality breeding stock sales to neighbouring farms.',
      activities: [
        'Selection of fast-growing meat & breeding goat stock',
        'Structured goat shelters and controlled feeding systems',
        'Preventive veterinary care and vaccination protocols',
        'Dual revenue from meat off-take and breeding stock'
      ]
    },
    {
      id: 'dairy-goats',
      tag: 'Value Chain 04',
      title: 'Dairy Goat Production',
      icon: 'Milk',
      image: dairyGoatsImg,
      imageAlt: 'Dairy goats in a clean milking and feeding stall',
      summary:
        'Diversifying daily farm cash flow through nutritious dairy goat milk and hygienic post-harvest handling.',
      activities: [
        'High-yielding dairy goat acquisition & breeding',
        'Dedicated dairy stalls and clean milking parlour setup',
        'Hygienic milk handling, cooling & storage facilities',
        'Consistent supply to households, hotels & milk buyers'
      ]
    }
  ],
  infrastructure: [
    {
      title: 'On-Farm Fodder & Hay Production',
      icon: 'Wheat',
      description:
        'Dedicating part of the 5–10 acres to high-yield fodder crops, hay bailing, and feed conservation to insulate the farm from commercial feed price spikes.'
    },
    {
      title: 'Borehole Water Distribution',
      icon: 'Droplets',
      description:
        'Upgrading the existing borehole with elevated storage tanks, pumping equipment, troughs, and water-saving reticulation for livestock, poultry, and fodder irrigation.'
    }
  ]
}




export const galleryData = {
  eyebrow: 'On the Ground in Naivasha',
  title: 'Farm & Value Chain Gallery',
  lead: 'A visual look at our indigenous poultry, small ruminant enterprises, fodder cultivation, and borehole water infrastructure.',
  categories: [
    { key: 'all', label: 'All Photos' },
    { key: 'livestock', label: 'Poultry & Livestock' },
    { key: 'infrastructure', label: 'Land, Fodder & Water' }
  ],
  items: [
    {
      id: 'gal-1',
      title: 'Free-Range Pasture & Farm Grounds',
      category: 'infrastructure',
      caption: '5–10 acres of family-owned agricultural land in Naivasha Sub-County.',
      image: heroFarmImg
    },
    {
      id: 'gal-2',
      title: 'Indigenous Kienyeji Poultry',
      category: 'livestock',
      caption: 'Hardy local chicken breeds raised for quality table eggs and meat.',
      image: poultryImg
    },
    {
      id: 'gal-3',
      title: 'Meat Sheep Unit',
      category: 'livestock',
      caption: 'Healthy breeding and fattening flock managed on rotational pasture.',
      image: sheepImg
    },
    {
      id: 'gal-4',
      title: 'Meat & Breeding Goats',
      category: 'livestock',
      caption: 'Resilient goat herd supplying regional meat markets and breeding stock.',
      image: meatGoatsImg
    },
    {
      id: 'gal-5',
      title: 'Dairy Goat Enterprise',
      category: 'livestock',
      caption: 'High-yielding dairy goats paired with hygienic milk-handling standards.',
      image: dairyGoatsImg
    },
    {
      id: 'gal-6',
      title: 'Fodder & Borehole Water Systems',
      category: 'infrastructure',
      caption: 'On-farm fodder cultivation supported by reliable borehole water reticulation.',
      image: boreholeImg
    },
  {
    id: 'gal-7',
    title: 'Hay Bales & Fodder Storage',
    category: 'infrastructure',
    caption: 'Baled hay and fodder storage for year-round livestock feed supply.',
    image: hayBales
  },
  {
    id: 'gal-8',
    title: 'Slatted Livestock Housing',
    category: 'infrastructure',
    caption: 'Raised slatted housing for sheep and goats to ensure hygiene and comfort.',
    image: slattedHouse
  }
,  {
    id: 'gal-9',
    title: 'Poultry Coop & Feeding Area',
    category: 'infrastructure',
    caption: 'Well-ventilated poultry coop with feeders and drinkers for indigenous chickens.',
    image: poultryHouse
  },
  {
    id: 'gal-10',
    title: 'Nappier Grass Fodder Cultivation',
    category: 'infrastructure',
    caption: 'High-yielding Nappier grass grown for livestock feed and fodder conservation.',
    image: nappier
  }
  ]
}
