export type Category = "Game" | "Social" | "AI" | "DeFi" | "Utility" | "NFT";

export interface Token {
  symbol: string;
  mcap: number;
  mcapChange: number;
  volume: number;
}

export interface Socials {
  twitter?: string;
  website?: string;
}

export interface FeaturedApp {
  id: string;
  logo: string;
  name: string;
  creator: string;
  description: string;
  category: Category;
  token: Token;
  socials: Socials;
}

export interface Project {
  id: string;
  image: string;
  name: string;
  creator: string;
  description: string;
  category: Category;
  token: string;
}

export interface PortfolioItem {
  id: string;
  app: string;
  logo: string;
  amount: string;
  currency: string;
  change: number;
}

export interface ActivityEvent {
  id: string;
  type: "agent" | "earnings" | "milestone" | "supporter";
  title: string;
  description?: string;
  timestamp: string;
  date: string;
}

export const categories: Category[] = ["Game", "Social", "AI", "DeFi", "Utility", "NFT"];

export const featuredApps: FeaturedApp[] = [
  {
    id: "1",
    logo: "/logos/cardsplay.png",
    name: "CardsPlay",
    creator: "Gameaidev",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    category: "Game",
    token: {
      symbol: "CPY",
      mcap: 461980,
      mcapChange: 34.6,
      volume: 47000
    },
    socials: {
      twitter: "https://twitter.com/cardsplay",
      website: "https://cardsplay.game"
    }
  },
  {
    id: "2",
    logo: "/logos/chatai.png",
    name: "ChatAI",
    creator: "Socialaidev",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    category: "Social",
    token: {
      symbol: "CHATAI",
      mcap: 131980,
      mcapChange: 34.6,
      volume: 27000
    },
    socials: {
      twitter: "https://twitter.com/chatai",
      website: "https://chatai.app"
    }
  },
  {
    id: "3",
    logo: "/logos/soccer.png",
    name: "Soccer",
    creator: "Gameaidev",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    category: "Game",
    token: {
      symbol: "SCC",
      mcap: 221980,
      mcapChange: -24.5,
      volume: 19000
    },
    socials: {
      twitter: "https://twitter.com/soccer"
    }
  }
];

export const projects: Project[] = [
  {
    id: "1",
    image: "/images/cardsplay-preview.png",
    name: "CardsPlay",
    creator: "Gameaidev",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...",
    category: "Game",
    token: "CPY"
  },
  {
    id: "2",
    image: "/images/chatai-preview.png",
    name: "ChatAI",
    creator: "Socialaidev",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...",
    category: "Social",
    token: "CHATAI"
  },
  {
    id: "3",
    image: "/images/soccer-preview.png",
    name: "Soccer",
    creator: "Gameaidev",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...",
    category: "Game",
    token: "SCC"
  },
  {
    id: "4",
    image: "/images/cryptofund-preview.png",
    name: "CryptoFund",
    creator: "Defidev",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...",
    category: "DeFi",
    token: "CFD"
  },
  {
    id: "5",
    image: "/images/metarealms-preview.png",
    name: "MetaRealms",
    creator: "NFTdev",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...",
    category: "NFT",
    token: "MTR"
  },
  {
    id: "6",
    image: "/images/aiassist-preview.png",
    name: "AIAssist",
    creator: "AIdev",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...",
    category: "AI",
    token: "AIA"
  },
  {
    id: "7",
    image: "/images/utilapp-preview.png",
    name: "UtilApp",
    creator: "Utildev",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...",
    category: "Utility",
    token: "UTL"
  },
  {
    id: "8",
    image: "/images/socialhub-preview.png",
    name: "SocialHub",
    creator: "Socialaidev",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod...",
    category: "Social",
    token: "SHB"
  }
];

export const portfolio: PortfolioItem[] = [
  {
    id: "1",
    app: "CryptoFund",
    logo: "/logos/cryptofund.png",
    amount: "1.2534",
    currency: "ETH",
    change: 12.4
  },
  {
    id: "2",
    app: "MetaRealms",
    logo: "/logos/metarealms.png",
    amount: "3.6721",
    currency: "ETH",
    change: -5.2
  },
  {
    id: "3",
    app: "CardsPlay",
    logo: "/logos/cardsplay.png",
    amount: "45.67",
    currency: "USD",
    change: 34.6
  },
  {
    id: "4",
    app: "ChatAI",
    logo: "/logos/chatai.png",
    amount: "0.5",
    currency: "SOL",
    change: 8.3
  }
];

export const activities: ActivityEvent[] = [
  {
    id: "1",
    type: "agent",
    title: "Agent improved CardsPlay",
    description: "Optimized loading speed by 34%",
    timestamp: "2 hours ago",
    date: "Today"
  },
  {
    id: "2",
    type: "earnings",
    title: "Earned $12.40 from CardsPlay",
    description: "34 new supporters joined",
    timestamp: "5 hours ago",
    date: "Today"
  },
  {
    id: "3",
    type: "milestone",
    title: "ChatAI reached 1,000 users!",
    timestamp: "18 hours ago",
    date: "Yesterday"
  },
  {
    id: "4",
    type: "supporter",
    title: "New supporter: alice.eth",
    description: "Joined CardsPlay",
    timestamp: "20 hours ago",
    date: "Yesterday"
  }
];
