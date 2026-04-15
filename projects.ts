export interface Project {
  id: number;
  slug: string;
  title: string;
  category: string;
  image: string;
  gallery?: string[];
  description: string;
  introduction: string;
  contentExplanation: string;
  purpose: string;
  keyInsights: string[];
  designApproach: string;
  tools: string[];
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "sustainable-living",
    title: "Sustainable Living",
    category: "Infographic",
    image: "https://i.ibb.co/Xxt3HKCj/Screenshot-2026-04-16-011336-1.png",
    gallery: [
      "https://i.ibb.co/20Vm376y/Join-the-movement-toward-a-greener-future-Small-changes-in-our-daily-routines-lead-to-massive-impac.png",
      "https://i.ibb.co/yrpg32F/00000000088.png",
      "https://i.ibb.co/27Q7W96b/Sustainable-Growth.png"
    ],
    description: "A deep dive into the environmental impact of modern lifestyles and a roadmap for sustainable transformation.",
    introduction: "Climate change is the defining challenge of our generation. This visual guide moves beyond simple tips to explore the systemic impact of individual choices and the cumulative power of lifestyle shifts.",
    contentExplanation: "The design features a 'Day in the Life' timeline, highlighting the carbon cost of morning commutes, dietary choices, and energy consumption at home. It uses life-cycle analysis data to provide actionable, high-impact alternatives for each stage of the day.",
    purpose: "To empower individuals with data-driven insights, helping them transition from awareness to meaningful action without feeling overwhelmed by the scale of the crisis.",
    keyInsights: [
      "Switching to a plant-based diet one day a week can reduce your personal carbon footprint by up to 15%.",
      "Fast fashion is responsible for 10% of global carbon emissions—more than all international flights and maritime shipping combined.",
      "Energy-efficient home upgrades typically pay for themselves within 18 months through reduced utility costs.",
      "The 'circular economy' model can reduce industrial waste by 70% if adopted at scale."
    ],
    designApproach: "I chose a clean, earth-toned palette (forest greens and warm grays) to reflect the theme. Organic shapes and soft icons were used to make complex environmental data feel approachable and optimistic.",
    tools: ["Canva", "Adobe Illustrator", "Figma"]
  },
  {
    id: 2,
    slug: "marketing-consultancy",
    title: "Marketing Consultancy",
    category: "Infographic",
    image: "https://i.ibb.co/fVLbg2zt/Your-business-has-untapped-potential-We-have-the-strategy-to-unlock-it.jpg",
    gallery: [
      "https://i.ibb.co/ycxYxN73/Orange-and-Black-Marketing-Consultancy-Instagram-Post-2.png",
      "https://i.ibb.co/j95MQqKY/Blue-and-White-Modern-Professional-Software-Development-Services-Instagram-Post.png"
    ],
    description: "Decoding the complex path to purchase in a fragmented digital landscape.",
    introduction: "In a crowded digital marketplace, understanding the path to purchase is critical. This infographic breaks down the modern marketing funnel, moving beyond the traditional linear model.",
    contentExplanation: "The visual uses a classic funnel shape but adds 'loyalty loops' and 'advocacy cycles' to represent the non-linear nature of modern digital shopping. It details specific touchpoints at the Awareness, Consideration, Conversion, and Advocacy stages.",
    purpose: "To provide marketing teams with a clear, data-backed framework for content strategy at every stage of the modern customer lifecycle.",
    keyInsights: [
      "Retargeting ads are 70% more likely to convert than standard display ads by maintaining brand salience.",
      "Content marketing generates 3x as many leads as traditional outbound marketing while costing 62% less.",
      "Increasing customer retention by just 5% can lead to a profit increase of 25% to 95%.",
      "Omnichannel shoppers have a 30% higher lifetime value than those who shop using only one channel."
    ],
    designApproach: "I used a high-contrast professional palette with bold, authoritative typography. The funnel itself is the central anchor, with call-out boxes for key statistics and conversion benchmarks.",
    tools: ["Canva", "Figma", "Adobe InDesign"]
  },
  {
    id: 3,
    slug: "health-wellness",
    title: "Health & Wellness",
    category: "Infographic",
    image: "https://i.ibb.co/LWHXShm/Background-Academia.jpg",
    gallery: [
      "https://i.ibb.co/wZ9ZQYbK/Heart.png",
      "https://i.ibb.co/ZnkZrvt/Monitor-your-heart-rate-variability-to-balance-intense-training-days-with-proper-rest-and-recovery-s.png",
      "https://i.ibb.co/mLxc6wT/sample-for-ethara-ai.png",
      "https://i.ibb.co/DHs52HCz/sample-for-ethar-02.jpg",
      "https://i.ibb.co/FLn8p2Ms/sample-for-ethara-i-03.jpg"
    ],
    description: "An exploration of the biological necessity of sleep and its direct impact on cognitive resilience.",
    introduction: "Sleep is the foundation of health. This infographic moves beyond basic advice to explore the complex biological processes that happen while we sleep and how they impact our cognitive performance and emotional stability.",
    contentExplanation: "The visual tracks the four stages of sleep (N1, N2, N3, and REM) and their specific physiological benefits, such as neuroplasticity, memory consolidation, and physical repair. It includes a data-backed guide for optimizing 'sleep hygiene'.",
    purpose: "To educate students and high-performance professionals on the vital importance of rest for long-term cognitive health and daily productivity.",
    keyInsights: [
      "REM sleep is crucial for emotional regulation and creative problem-solving, acting as 'overnight therapy'.",
      "Exposure to blue light from screens suppresses melatonin production for up to 2 hours, disrupting the sleep cycle.",
      "Consistent sleep schedules are more important for circadian rhythm health than the total number of hours slept.",
      "Chronic sleep deprivation is linked to a 40% decrease in the brain's ability to form new memories."
    ],
    designApproach: "I used a soothing dark mode aesthetic with deep purples, soft yellows, and midnight blues. Circular diagrams were used to represent the cyclical and restorative nature of sleep stages.",
    tools: ["Canva", "Figma"]
  },
  {
    id: 4,
    slug: "cybersecurity-essentials",
    title: "Cybersecurity Essentials",
    category: "Infographic",
    image: "https://i.ibb.co/qLDyWMMD/ORVZDV0.jpg",
    gallery: [
      "https://i.ibb.co/RTRdbVcC/5199008.jpg",
      "https://i.ibb.co/yBkzmQ0P/7346196.jpg",
      "https://i.ibb.co/S46FJVHj/5183787.jpg",
      "https://i.ibb.co/9HJqkq56/4859170.jpg",
      "https://i.ibb.co/YFjN40wz/Untitled-design-4.png",
      "https://i.ibb.co/ycSn2DnF/Untitled-design-5.png"
    ],
    description: "A deep dive into digital defense mechanisms and personal data protection strategies.",
    introduction: "In an increasingly connected world, cybersecurity is no longer optional. This comprehensive project explores the layers of digital defense required to protect sensitive information from sophisticated modern threats.",
    contentExplanation: "The project is structured as a multi-part visual guide. It covers the anatomy of a cyber attack, the importance of end-to-end encryption, and the role of AI in both threat detection and creation. The gallery includes detailed deep-dives into network security, mobile safety, and social engineering tactics.",
    purpose: "To provide a clear, actionable roadmap for individuals and small businesses to harden their digital footprint and build a culture of security awareness.",
    keyInsights: [
      "95% of cybersecurity breaches are caused by human error, emphasizing the need for education.",
      "Multi-factor authentication (MFA) blocks 99.9% of automated account takeover attacks.",
      "Zero Trust architecture is becoming the standard for modern enterprise security.",
      "Regular software updates are the simplest yet most effective defense against known vulnerabilities."
    ],
    designApproach: "I used a 'Cyber-Noir' aesthetic with deep blacks, electric blues, and high-visibility red accents. The layout uses a modular grid to allow for complex data to be digested in small, focused chunks.",
    tools: ["Canva", "Figma", "Adobe Illustrator"]
  },
  {
    id: 5,
    slug: "social-media-campaign",
    title: "Social Media Campaign",
    category: "Design",
    image: "https://picsum.photos/seed/design1/800/600",
    description: "A multi-platform social media strategy designed to build community and drive engagement for a high-growth tech startup.",
    introduction: "In the digital attention economy, a brand's social presence is its most vital touchpoint. This project involved developing a cohesive visual and strategic roadmap for a tech startup's launch phase.",
    contentExplanation: "The work included creating a comprehensive set of dynamic templates for Instagram, LinkedIn, and X (Twitter). I focused on building a 'visual language' that allows for rapid content creation while maintaining strict brand consistency across different content pillars.",
    purpose: "To establish a strong, recognizable, and trustworthy visual identity that resonates with early adopters and investors alike.",
    keyInsights: [
      "Consistent visual storytelling increases brand recall by up to 80% among target demographics.",
      "Interactive and educational content pillars drive 2x more organic engagement than purely promotional posts.",
      "Platform-specific visual optimization is crucial for maintaining a professional and native feel in different social ecosystems.",
      "A modular design system reduces content production time by 40% for internal marketing teams."
    ],
    designApproach: "I used a vibrant, high-contrast palette with bold typography and custom geometric illustrations to create a sense of energy and innovation.",
    tools: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "After Effects"]
  },
  {
    id: 6,
    slug: "brand-identity",
    title: "Brand Identity",
    category: "Design",
    image: "https://picsum.photos/seed/design2/800/600",
    description: "A complete visual identity system designed to communicate core values and ensure long-term brand scalability.",
    introduction: "A brand is more than just a logo; it is the sum of every visual and emotional interaction a customer has with a company. This project involved building a foundational identity from the ground up.",
    contentExplanation: "The scope covered logo architecture, a sophisticated color system, typography hierarchies, and a comprehensive brand book detailing application across digital and physical touchpoints.",
    purpose: "To create a timeless, versatile, and authoritative identity that positions the business as a leader in its respective market.",
    keyInsights: [
      "Strategic color psychology is essential for influencing customer perception and building emotional trust.",
      "Logo scalability and responsiveness are non-negotiable for modern brands operating across diverse digital platforms.",
      "A well-defined typography system ensures consistent brand voice across all communication channels.",
      "Brand guidelines provide the necessary framework for maintaining identity integrity as the company scales."
    ],
    designApproach: "I focused on minimalist and Swiss-design principles to ensure the brand remains modern, adaptable, and highly legible across all media.",
    tools: ["Adobe Illustrator", "Figma", "Adobe InDesign"]
  },
  {
    id: 7,
    slug: "minimalist-posters",
    title: "Minimalist Posters",
    category: "Design",
    image: "https://picsum.photos/seed/design3/800/600",
    description: "A series of conceptual posters exploring the intersection of negative space, typography, and minimalist storytelling.",
    introduction: "Sometimes, the most powerful message is the one that isn't explicitly shown. This series explores the 'less is more' philosophy in modern visual communication.",
    contentExplanation: "Each poster in the series uses a single, carefully crafted central element and a restricted color palette to convey complex socio-cultural concepts through the strategic use of negative space.",
    purpose: "To demonstrate the profound effectiveness of minimalist design in capturing attention and delivering a clear, singular message in a noisy world.",
    keyInsights: [
      "Negative space is a powerful communicative tool that can be as expressive as the subject itself.",
      "A restricted color palette creates strong visual cohesion and forces a focus on form and composition.",
      "Simplicity in design often leads to higher memorability and a more sophisticated brand perception.",
      "The 'reductionist' approach requires more precision than complex design, as every element must be perfect."
    ],
    designApproach: "I used a Swiss-inspired design approach with a rigid grid system, focusing on mathematical balance and high-impact typography.",
    tools: ["Adobe Illustrator", "Adobe InDesign", "Photoshop"]
  },
  {
    id: 8,
    slug: "ui-ux-concepts",
    title: "UI/UX Concepts",
    category: "Design",
    image: "https://picsum.photos/seed/design4/800/600",
    description: "Experimental mobile app interfaces designed to prioritize ergonomic, gesture-based navigation for the next generation of users.",
    introduction: "The future of mobile interaction is moving away from traditional buttons and toward intuitive, fluid, and gesture-driven experiences.",
    contentExplanation: "This project explores unconventional UI patterns that prioritize 'thumb-reach' zones and fluid motion transitions to create a more ergonomic and natural mobile experience.",
    purpose: "To push the boundaries of standard mobile interface design and explore more efficient ways for users to interact with complex data on small screens.",
    keyInsights: [
      "Gesture-based navigation significantly reduces cognitive load for power users by utilizing muscle memory.",
      "Subtle visual feedback and micro-interactions are essential for guiding users through non-standard UI patterns.",
      "Accessibility and inclusive design must be the foundation of any experimental interaction model.",
      "Motion design is not just aesthetic; it is a functional tool for establishing hierarchy and spatial awareness."
    ],
    designApproach: "I employed a 'Glassmorphism' aesthetic with soft shadows, vibrant gradients, and layered transparencies to create a sense of depth and tactile hierarchy.",
    tools: ["Figma", "Adobe After Effects", "Protopie", "Adobe Photoshop"]
  }
];
