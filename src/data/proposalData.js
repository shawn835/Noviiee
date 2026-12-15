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
  { id: 'about', label: 'About & Impact' },
  { id: 'enterprises', label: 'Value Chains' },
  { id: 'financials', label: 'Budget & Roadmap' },
  { id: 'sustainability', label: 'Sustainability' },
  { id: 'gallery', label: 'Gallery' }
]

export const heroData = {
  companyName: 'Noviiee Adventures Co. Ltd',
  location: 'Naivasha Sub-County, Nakuru County • Kenya',
  headline: 'Integrated Poultry & Mixed Livestock Farming for Sustainable Food Security',
  subheadline:
    'Scaling a women- and youth-led commercial agribusiness on 5–10 acres of borehole-equipped land—combining indigenous poultry, meat sheep, meat goats, and dairy goats.',
  fundingBadge: 'KSh 8,000,000 Funding Proposal',
  durationBadge: '24-Month Execution Plan',
  heroImage: heroFarmImg,
  heroImageAlt: 'Free-range indigenous poultry grazing on lush green pasture in Naivasha',
  highlights: [
    {
      icon: 'MapPin',
      value: '5–10 Acres',
      label: 'Family land with dedicated fodder & grazing zones'
    },
    {
      icon: 'Droplets',
      value: 'Borehole Water',
      label: 'On-site water supply supporting year-round output'
    },
    {
      icon: 'Sprout',
      value: '4 Value Chains',
      label: 'Indigenous chicken, meat sheep, meat & dairy goats'
    },
    {
      icon: 'Users',
      value: 'Women & Youth Led',
      label: 'Majority shareholding driving inclusive rural jobs'
    }
  ]
}

export const aboutData = {
  eyebrow: 'Company Profile & Social Impact',
  title: 'Rooted in Naivasha, Led by Women & Youth',
  lead: 'Noviiee Adventures Co. Ltd is transitioning an active small-scale poultry operation into a structured, commercially viable mixed livestock enterprise.',
  companyFacts: [
    {
      label: 'Legal Entity',
      value: 'Registered Limited Company (Kenya)',
      icon: 'Building2'
    },
    {
      label: 'Current Baseline',
      value: 'Below 500 Indigenous Birds',
      icon: 'Bird'
    },
    {
      label: 'Land & Water Base',
      value: '5–10 Acres Family Land + Borehole',
      icon: 'LandPlot'
    },
    {
      label: 'Policy Alignment',
      value: 'KeLCoP Naivasha Priority Value Chains',
      icon: 'Award'
    }
  ],
  empowerment: {
    badge: 'Inclusive Governance',
    heading: 'Majority Women & Youth Shareholding',
    summary:
      'Women and youth (including shareholding in the 18–35 age bracket) collectively hold the majority stake, placing decision-making, agribusiness skills, and rural job creation at the center of farm growth.',
    pillars: [
      'Women-led strategic & financial decision-making',
      'Hands-on youth involvement in livestock & poultry management',
      'Direct farm jobs plus market linkages for local input suppliers',
      'Outreach & breeding stock supply for neighbouring smallholders'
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
        'Acquisition of healthy, adaptable breeding ewes & rams',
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
export const financialsData = {
  eyebrow: 'Capital Allocation & Execution',
  title: 'KSh 8,000,000 Budget & 24-Month Rollout',
  lead: 'Indicative capital plan structured for disciplined procurement, infrastructure readiness, herd/flock scaling, and commercial market entry.',
  totalBudget: 8000000,
  budgetNote:
    'Budget figures are indicative and will be supported by supplier quotations, technical/borehole assessments, and a detailed procurement schedule prior to implementation.',
  budgetItems: [
    {
      id: 'goat-dairy-goat',
      component: 'Goat and dairy goat acquisition',
      amount: 1250000,
      group: 'livestock'
    },
    {
      id: 'sheep-acq',
      component: 'Sheep acquisition',
      amount: 850000,
      group: 'livestock'
    },
    {
      id: 'poultry-stock',
      component: 'Poultry stock and production inputs',
      amount: 450000,
      group: 'livestock'
    },
    {
      id: 'livestock-housing',
      component: 'Livestock housing and fencing',
      amount: 850000,
      group: 'infrastructure'
    },
    {
      id: 'chicken-housing',
      component: 'Indigenous chicken housing and equipment',
      amount: 750000,
      group: 'infrastructure'
    },
    {
      id: 'borehole-water',
      component: 'Borehole distribution and water storage',
      amount: 550000,
      group: 'infrastructure'
    },
    {
      id: 'fodder-feed',
      component: 'Fodder production and feed equipment',
      amount: 900000,
      group: 'operations'
    },
    {
      id: 'milk-marketing',
      component: 'Milk handling and livestock marketing facilities',
      amount: 500000,
      group: 'operations'
    },
    {
      id: 'vet-health',
      component: 'Veterinary services and animal health',
      amount: 300000,
      group: 'operations'
    },
    {
      id: 'working-capital',
      component: 'Working capital and contingency',
      amount: 1600000,
      group: 'capital'
    }
  ],
  phases: [
    {
      id: 'phase-1',
      period: 'Months 1–3',
      title: 'Project Preparation',
      deliverables: [
        'Secure written family land-use consent & complete site assessment',
        'Verify borehole yield/capacity and water quality',
        'Obtain required regulatory approvals & finalize procurement planning'
      ]
    },
    {
      id: 'phase-2',
      period: 'Months 4–6',
      title: 'Infrastructure Development',
      deliverables: [
        'Construct indigenous poultry housing and sheep/goat enclosures',
        'Install water storage tanks, pumping, and distribution lines',
        'Prepare and establish fodder production areas'
      ]
    },
    {
      id: 'phase-3',
      period: 'Months 7–12',
      title: 'Livestock Acquisition & Production',
      deliverables: [
        'Acquire indigenous poultry, meat sheep, meat goats, and dairy goats',
        'Launch routine vaccination, veterinary care, and biosecurity protocols',
        'Commence fodder harvesting and structured farm record-keeping'
      ]
    },
    {
      id: 'phase-4',
      period: 'Months 13–18',
      title: 'Commercial Operations',
      deliverables: [
        'Scale poultry, milk, sheep, and goat output toward commercial targets',
        'Build steady buyer relationships and reliable supply schedules',
        'Refine breeding management and feed efficiency'
      ]
    },
    {
      id: 'phase-5',
      period: 'Months 19–24',
      title: 'Consolidation & Expansion',
      deliverables: [
        'Evaluate production volumes, revenue, and financial performance',
        'Strengthen market off-take and review local job/community impact',
        'Plan the next commercial expansion phase'
      ]
    }
  ],
  outcomes: [
    'Higher indigenous chicken & egg output',
    'Active sheep, meat goat & dairy goat units',
    'Reliable on-farm fodder & borehole water access',
    'Direct & indirect rural employment growth'
  ]
}

export const sustainabilityData = {
  eyebrow: 'Stewardship, Governance & Resilience',
  title: 'Built for Environmental & Operational Accountability',
  lead: 'Responsible resource management, structured record-keeping, and proactive risk controls safeguard both farm productivity and partner funds.',
  pillars: [
    {
      title: 'Environmental & Social Sustainability',
      icon: 'Leaf',
      points: [
        'Manure recycling to fertilize on-farm fodder and crop plots',
        'Borehole water conservation and efficient trough reticulation',
        'High animal welfare, vaccination, and responsible veterinary use',
        'Full compliance with environmental and water-use approvals'
      ]
    },
    {
      title: 'Management & Financial Accountability',
      icon: 'ClipboardCheck',
      points: [
        'Active director oversight paired with dedicated daily farm management',
        'Auditable financial, procurement, and employment registers',
        'Detailed livestock, veterinary, production, and sales logs',
        'Ring-fenced grant utilization with scheduled donor progress reports'
      ]
    }
  ],
  risks: [
    {
      risk: 'Animal Diseases',
      mitigation: 'Routine vaccination schedules, veterinary supervision, and strict farm biosecurity.'
    },
    {
      risk: 'Water Shortages',
      mitigation: 'Preventive borehole maintenance, elevated storage tanks, and water-saving lines.'
    },
    {
      risk: 'Feed Price Volatility',
      mitigation: 'On-farm fodder and hay production supplemented by alternative feed sourcing.'
    },
    {
      risk: 'Market Fluctuations',
      mitigation: 'Diversified off-take across traders, butcheries, hotels, milk buyers, and cooperatives.'
    },
    {
      risk: 'Climate Variability',
      mitigation: 'Climate-smart fodder cultivation, feed conservation, and resilient indigenous genetics.'
    },
    {
      risk: 'Financial & Procurement Risk',
      mitigation: 'Transparent supplier quotes, budget tracking, and segregated project accounting.'
    }
  ]
}

 export const partnerData = {
  eyebrow: 'Funding & Commercial Off-Take',
  title: 'Partner With Noviiee Adventures Co. Ltd',
  lead: 'We welcome agricultural development grants, women and youth enterprise programmes, strategic partnerships, and commercial off-take buyers.',
  contact: {
    location: 'Naivasha Sub-County, Nakuru County, Kenya',
    email: 'noviieeadventures.ke@gmail.com',
    phoneDisplay: '+254 722 380 138',
    whatsappNumber: '254722380138'
  },
  revenueStreams: [
    'Indigenous chicken & table eggs',
    'Meat sheep & meat goats',
    'Quality breeding livestock',
    'Fresh dairy goat milk',
    'Organic manure & farm by-products'
  ],
  targetBuyers:
    'Hotels, restaurants, butcheries, livestock traders, milk buyers & agricultural cooperatives.',
  partnershipTypes: [
    'Non-Repayable Agricultural Grant (Preferred)',
    'Women & Youth Agribusiness Programme',
    'Livestock Commercialization Partnership',
    'Strategic Investment / Blended Finance',
    'Commercial Off-Take / Supply Agreement'
  ],
  declaration: {
    company: 'Noviiee Adventures Co. Ltd',
    location: 'Naivasha Sub-County, Nakuru County, Kenya',
    date: 'December 2026',
    statement:
      'All funding received will be utilized exclusively for approved agricultural project activities in full compliance with applicable Kenyan laws, environmental regulations, and institutional due-diligence standards.'
  }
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
