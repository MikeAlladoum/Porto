export const techStack = [
  { name: 'Solidity', icon: 'SOL', category: 'blockchain' },
  { name: 'JavaScript', icon: 'JS', category: 'language' },
  { name: 'React', icon: 'REACT', category: 'frontend' },
  { name: 'Node.js', icon: 'NODE', category: 'backend' },
  { name: 'Python', icon: 'PY', category: 'language' },
  { name: 'Hardhat', icon: 'HH', category: 'tools' },
  { name: 'Ethers.js', icon: 'ETH', category: 'web3' },
  { name: 'Web3.js', icon: 'W3', category: 'web3' },
  { name: 'Solana', icon: 'SOL', category: 'blockchain' },
  { name: 'PostgreSQL', icon: 'PG', category: 'database' },
  { name: 'MySQL', icon: 'SQL', category: 'database' },
  { name: 'GitHub', icon: 'GIT', category: 'tools' },
  { name: 'WalletConnect', icon: 'WC', category: 'web3' },
  { name: 'MetaMask', icon: 'MM', category: 'web3' },
  { name: 'Next.js', icon: 'NEXT', category: 'frontend' },
  { name: 'Tailwind CSS', icon: 'CSS', category: 'frontend' },
];

export const projects = [
  {
    id: 1,
    title: 'KOYA - Solana Transaction App',
    description: 'A cutting-edge transaction application built on Solana blockchain during the Dev3PACK hackathon. Featuring seamless wallet integration and modern Web3 UI for secure and fast transactions.',
    image: '',
    stack: ['Solana', 'React', 'Wallet Integration', 'TypeScript'],
    github: 'https://github.com/MikeAlladoum/KOYA-',
    demo: 'https://koya-iota.vercel.app/',
    featured: true,
    status: 'Completed',
  },
  {
    id: 2,
    title: 'Sentinel Liquidation',
    description: 'Advanced DeFi monitoring tool for tracking and analyzing liquidation risks. Provides real-time dashboard analytics and risk assessment for blockchain positions.',
    image: '',
    stack: ['Web3', 'DeFi', 'Analytics', 'Dashboard'],
    github: 'https://github.com/MikeAlladoum/sentinel-liquidation',
    demo: null,
    featured: true,
    status: 'In Progress',
  },
  {
    id: 3,
    title: 'WalletConnect DApp',
    description: 'Secure multi-wallet connection application with session management. Enables safe and intuitive Web3 wallet interactions with full authentication.',
    image: '',
    stack: ['WalletConnect', 'React', 'Web3.js', 'Security'],
    github: 'https://github.com/MikeAlladoum/Wallet_connet',
    demo: 'https://wallet-connet-nine.vercel.app/',
    featured: true,
    status: 'Completed',
  },
  {
    id: 4,
    title: 'DApp Enchères (Auction Platform)',
    description: 'Decentralized auction platform leveraging Solidity smart contracts. Fully functional blockchain-based bidding system with transparent transactions.',
    image: '',
    stack: ['Solidity', 'Hardhat', 'Smart Contracts', 'Ethereum'],
    github: 'https://github.com/MikeAlladoum/DAPP_Ench-res',
    demo: null,
    featured: true,
    status: 'Completed',
  },
  {
    id: 5,
    title: 'Sales Analytics Platform',
    description: 'Comprehensive Python application for sales data analysis and visualization. Demonstrates strong data handling and analytical capabilities.',
    image: '',
    stack: ['Python', 'Data Analysis', 'Pandas', 'Visualization'],
    github: null,
    demo: null,
    featured: false,
    status: 'Completed',
  },
  {
    id: 6,
    title: 'Distributed Temperature System',
    description: 'Intelligent distributed system for real-time temperature analysis and monitoring across multiple nodes. Built with focus on reliability and scalability.',
    image: '',
    stack: ['Distributed Systems', 'Python', 'Real-time Data', 'IoT'],
    github: null,
    demo: null,
    featured: false,
    status: 'Completed',
  },
];

export const certifications = [
  {
    id: 1,
    title: 'Blockchain Specialization',
    issuer: 'University at Buffalo',
    date: '2024',
    badge: 'CHAIN',
  },
  {
    id: 2,
    title: 'Binance Academy Certification',
    issuer: 'Binance Academy',
    date: '2024',
    badge: 'DOCS',
  },
  {
    id: 3,
    title: 'Dev3PACK Hackathon',
    issuer: 'Dev3PACK',
    date: '2024',
    badge: 'AWARD',
  },
];

export const testimonials = [
  {
    id: 1,
    name: 'Prof. Jean-Pierre Kévin',
    role: 'Python Professor, University at Buffalo',
    content: 'Mike has an exceptional adaptability mindset. Like Python itself, he quickly adjusts to new paradigms and technologies. His problem-solving approach is both systematic and creative.',
    avatar: 'JPK',
  },
  {
    id: 2,
    name: 'Sarah Mensah',
    role: 'Blockchain Engineer, DeFi Protocol',
    content: 'Working with Mike on the Sentinel project was impressive. His understanding of DeFi mechanisms and code quality is remarkable for someone at his career stage.',
    avatar: 'SM',
  },
  {
    id: 3,
    name: 'David Kofi',
    role: 'Fellow Developer & Collaborator',
    content: 'Mike is not just a developer—he\'s a builder. His passion for Web3 and genuine curiosity to learn drives every project he touches.',
    avatar: 'DK',
  },
  {
    id: 4,
    name: 'Dr. Amara Okafor',
    role: 'Blockchain Researcher & Mentor',
    content: 'I\'ve mentored many junior developers, but Mike\'s systematic approach to learning blockchain concepts is exceptional. He asks the right questions.',
    avatar: 'AO',
  },
];

export const experience = [
  {
    id: 1,
    title: 'Blockchain Specialization Started',
    description: 'Began deep dive into blockchain fundamentals and cryptography',
    date: 'Early 2023',
    type: 'learning',
  },
  {
    id: 2,
    title: 'First Smart Contract',
    description: 'Deployed first Solidity smart contract on Ethereum testnet',
    date: 'Mid 2023',
    type: 'milestone',
  },
  {
    id: 3,
    title: 'WalletConnect DApp Built',
    description: 'Created secure multi-wallet connection application',
    date: 'Late 2023',
    type: 'project',
  },
  {
    id: 4,
    title: 'DApp Enchères Platform',
    description: 'Launched decentralized auction platform with full contract suite',
    date: 'Q1 2024',
    type: 'project',
  },
  {
    id: 5,
    title: 'Dev3PACK Hackathon - KOYA',
    description: 'Built KOYA Solana transaction app, showcasing Solana expertise',
    date: 'Q2 2024',
    type: 'achievement',
  },
  {
    id: 6,
    title: 'Sentinel Liquidation',
    description: 'Developing advanced DeFi monitoring and risk analysis tool',
    date: 'Current',
    type: 'project',
  },
];

export const stats = [
  { label: 'Projects Built', value: '6+', icon: '' },
  { label: 'Technologies', value: '16+', icon: '' },
  { label: 'Years Experience', value: '3+', icon: '' },
  { label: 'Hackathons', value: '1+', icon: '' },
];

export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/MikeAlladoum',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/mikealladoum',
    icon: 'linkedin',
  },
  {
    name: 'Twitter',
    url: 'https://x.com/Mike_Alladoum',
    icon: 'twitter',
  },
  {
    name: 'Email',
    url: 'mailto:contact@mikealladoum.dev',
    icon: 'mail',
  },
];
