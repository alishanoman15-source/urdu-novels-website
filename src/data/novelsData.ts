export interface Novel {
  id: string;
  title: string;
  author: string;
  category: string;
  price: number;
  coverImage: string;
  desc: string;
  status?: string;
}

export const NOVELS_DATA: Novel[] = [
  { 
    id: 'NV-01', 
    title: 'DNA', 
    author: 'Noor Rajpoot', 
    category: 'Suspense & Mystery', 
    price: 1850,
    coverImage: '/images/DNA.webp',
    desc: 'The latest judicial thriller uncovering a complex DNA conspiracy.',
    status: 'Episode 2 Coming: 31-07-2026'
  },
  { 
    id: 'NV-02', 
    title: 'Mushaf', 
    author: 'Nemrah Ahmad', 
    category: 'Islamic & Social', 
    price: 1250,
    coverImage: '/images/mushif.webp',
    desc: 'A powerful spiritual journey of a young girl transforming through divine guidance.' 
  },
  { 
    id: 'NV-03', 
    title: 'Namal', 
    author: 'Nemrah Ahmad', 
    category: 'Judicial Thriller', 
    price: 1950,
    coverImage: '/images/namal.png',
    desc: 'An epic tale of justice, legal battles, moral redemption, and the Namal family.' 
  },
  { 
    id: 'NV-04', 
    title: 'Ankaboot', 
    author: 'Mehr un Nisa', 
    category: 'Socio-Political', 
    price: 1400,
    coverImage: '/images/ankaboot.jpg',
    desc: 'A deep commentary on social ethics and political intrigue.' 
  },
  { 
    id: 'NV-05', 
    title: 'Bhram Baqa Batil', 
    author: 'Mehr un Nisa', 
    category: 'Socio-Psychological', 
    price: 1100,
    coverImage: '/images/bharam baqa batil.jpg',
    desc: 'Exploring the complexities of human ego, sacrifice, and socio-economic realities.' 
  },
  { 
    id: 'NV-06', 
    title: 'Aab-e-Hayat', 
    author: 'Umera Ahmed', 
    category: 'Islamic & Socio-Economic', 
    price: 1650,
    coverImage: '/images/aby e hayt.jpg',
    desc: 'The powerful continuation of Peer-e-Kamil, focusing on interest-free ethics and faith.' 
  },
  { 
    id: 'NV-07', 
    title: 'Jannat Ke Pattay', 
    author: 'Nemrah Ahmad', 
    category: 'Suspense & Intelligence', 
    price: 1600,
    coverImage: '/images/janat ky patty.jpg',
    desc: 'A high-octane intelligence thriller exploring modesty, duty, and fate in Istanbul.' 
  },
  { 
    id: 'NV-08', 
    title: 'Peer-e-Kamil', 
    author: 'Umera Ahmed', 
    category: 'Islamic & Spiritual', 
    price: 1500,
    coverImage: '/images/peer e kamil.jpg',
    desc: 'The timeless saga of spiritual enlightenment, guiding millions from darkness to light.' 
  },
];