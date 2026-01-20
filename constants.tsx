
import React from 'react';
import { Home, Droplets, Trash2, Car, AppWindow as WindowIcon, Waves, Layers, ShieldAlert } from 'lucide-react';
import { Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 'house-wash',
    title: 'Exterior House Wash',
    description: 'Safe and effective soft wash for siding, stucco, and brick.',
    details: [
      'Removal of mold, algae, and dirt',
      'Soft wash technique to protect surfaces',
      'Window frame and trim cleaning included'
    ],
    target: 'Homeowners and property managers looking to boost curb appeal.',
    image: '/house.jpeg',
    beforeImage: '/house.jpeg',
    afterImage: '/house1.jpeg',
    icon: <Home className="w-6 h-6" />
  },
  {
    id: 'roof-cleaning',
    title: 'Roof Cleaning',
    description: 'Low-pressure treatment to remove unsightly algae and black streaks.',
    details: [
      'Biodegradable cleaning solutions',
      'Extends roof lifespan by removing organic growth',
      'No high-pressure damage to shingles or tiles'
    ],
    target: 'Properties with visible roof staining or lichen growth.',
    image: '/roof1.jpeg',
    beforeImage: '/roof2.jpeg',
    afterImage: '/roof1.jpeg',
    icon: <Droplets className="w-6 h-6" />
  },
  {
    id: 'gutter-cleaning',
    title: 'Gutter Cleaning',
    description: 'Manual debris removal and downspout testing for proper drainage.',
    details: [
      'Complete leaf and debris removal',
      'Downspout flushing to ensure flow',
      'Inspection of gutter integrity'
    ],
    target: 'Homes with trees nearby and buildings needing water management.',
    image: '/gutter.jpeg',
    beforeImage: '/gutter.jpeg',
    afterImage: '/gutter1.jpeg',
    icon: <Trash2 className="w-6 h-6" />
  },
  {
    id: 'driveway-cleaning',
    title: 'Driveway Cleaning',
    description: 'Professional surface cleaning for concrete, pavers, and asphalt.',
    details: [
      'Deep cleaning of dirt and grime',
      'Eco-friendly degreasing',
      'Surface sealer application available'
    ],
    target: 'Residential driveways, walkways, and commercial parking areas.',
    image: '/drive.jpeg',
    beforeImage: '/drive2.jpeg',
    afterImage: '/drive.jpeg',
    icon: <Car className="w-6 h-6" />
  },
  {
    id: 'window-cleaning',
    title: 'Exterior Window Cleaning',
    description: 'Professional streak-free finish for all exterior glass surfaces.',
    details: [
      'Pure water filtration system used',
      'Cleaning of screens and sills',
      'Removal of hard water spots'
    ],
    target: 'Homes and storefronts wanting crystal clear views.',
    image: '/glass.jpeg',
    icon: <WindowIcon className="w-6 h-6" />
  },
  {
    id: 'pool-deck',
    title: 'Pool Deck Cleaning',
    description: 'Restoration of pool surrounds for safety and aesthetics.',
    details: [
      'Slip-resistant cleaning',
      'Removal of sunscreen buildup and mildew',
      'Safe for Kool Deck and paver systems'
    ],
    target: 'Pool owners and community centers.',
    image: '/pool.jpeg',
    icon: <Waves className="w-6 h-6" />
  },
  {
    id: 'fence-cleaning',
    title: 'Fence Cleaning',
    description: 'Restore the beauty of your wood or PVC fencing.',
    details: [
      'Mold and graying removal',
      'Pressure adjustment based on material',
      'Prep for staining or painting'
    ],
    target: 'Aged wood or dirty vinyl fencing.',
    image: '/fence.jpeg',
    icon: <Layers className="w-6 h-6" />
  },
  {
    id: 'stain-removal',
    title: 'Additional Stain Removal',
    description: 'Targeted removal of tough rust, oil, and mineral stains.',
    details: [
      'Oil spot treatment',
      'Rust bloom removal from irrigation',
      'Graffiti removal services'
    ],
    target: 'Properties with specific, stubborn surface marks.',
    image: '/stain.jpeg',
    icon: <ShieldAlert className="w-6 h-6" />
  }
];

export const BUSINESS_INFO = {
  name: "Mr. T’s Pressure Cleaning LLC",
  owner: "Alexander Tellez",
  phone: "561-695-7022",
  phoneClean: "5616957022",
  email: "info@mrtspressurecleaningllc.com",
  serviceAreas: "Broward County & Palm Beach County, Florida",
  status: "Licensed & Insured"
};
