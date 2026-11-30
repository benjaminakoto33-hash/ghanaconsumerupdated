import { Link } from 'react-router-dom';
import { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import CallToAction from '../components/CallToAction';
import TributeModal from '../components/TributeModal';

// ============================================
// ORIGINAL ARTICLE IMAGE IMPORTS
// ============================================
import ncaImage from '../images/ncaImage.jpeg';
import industryImage from '../images/industryImage.jpeg';
import industryImage1 from '../images/industryImage1.jpeg';
import industryImage2 from '../images/industryImage2.jpeg';
import industryImage3 from '../images/industryImage3.jpeg';
import industryImage4 from '../images/industryImage4.jpeg';
import strengthImage from '../images/strenghtImage.jpeg';
import strengthImage2 from '../images/strenghtImage2.jpeg';
import strengthImage3 from '../images/strenghtImage3.jpeg';
import controversy from '../images/controversy.jpeg';
import controversy1 from '../images/controversy1.jpeg';
import controversy2 from '../images/controversy2.jpeg';
import ncap from '../images/ncap.jpeg';
import ncap2 from '../images/ncap2.jpeg';
import hmm1 from '../images/hmm1.jpeg';
import hmm2 from '../images/hmm2.jpeg';
import joy1 from '../images/joy1.jpeg';
import star1 from '../images/star1.jpeg';
import dstvImage from '../images/dstvImage.jpeg';

// ============================================
// KOFI KAPITO MEMORIAL IMAGE URLs (external)
// Swap these out for hosted images of Kofi Kapito.
// Using Unsplash placeholders — replace with real URLs.
// ============================================
const KOFI_IMAGES = {
  // Main portrait — hero slide 1 & 3
  portrait:
    'https://scontent.facc1-1.fna.fbcdn.net/v/t39.30808-6/933052298_1089219637484368_2021038451139008358_n.jpg?stp=dst-jpg_tt6&cstp=mx810x1080&ctp=p526x296&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=127cfc&_nc_eui2=AeFtALRt203RI1gQIPVSsC06Uk5Xn0xw1rFSTlefTHDWsRIH7iWD2qoPPpIO-XsJGek&_nc_ohc=9snAQAjIod0Q7kNvwFWNOPo&_nc_oc=AdrD9FAfFZlhHykAvcbL9CAa6E7lv3SHJNbZOOoZP3sSa31qY6iE57Zs5o0zECa3myA&_nc_zt=23&_nc_ht=scontent.facc1-1.fna&_nc_gid=y6seuRPUtNAG7VukmkxeMQ&_nc_ss=7b3a8&oh=00_AQX48vixZes_VgYMcuWVxSaL17zPHt1TtcMUhwhvNHFlMw&oe=6B138699',
  // Family / legacy image — hero slide 2 & legacy section
  family:
    'https://scontent.facc1-1.fna.fbcdn.net/v/t39.30808-6/916752350_30289381623983318_3587696088371527043_n.jpg?stp=dst-jpg_tt6&cstp=mx928x1152&ctp=s640x640&_nc_cat=106&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeF7ehQiUrQO5Ev_b1-tY4K7Us-bFGZu-gZSz5sUZm76BhBPD6yN_tPM5unop9BmY3s&_nc_ohc=bqGMfMLLb_oQ7kNvwFQywWn&_nc_oc=AdqRYdo7-Thv4ZiNO1SCZ16_u0ieG4yYJAAgPGFbGEUzx_jTgOv2BdhcU4Gs8lNMjhc&_nc_zt=23&_nc_ht=scontent.facc1-1.fna&_nc_gid=y6seuRPUtNAG7VukmkxeMQ&_nc_ss=7b3a8&oh=00_AQXaRah2PK2wTFrA3mLQ5OWpedneYaDgkySSO32ML2PF3Q&oe=6B13AB28',
  // Optional additional images for the third hero slide / gallery
  legacyAlt:
    'https://scontent.facc6-1.fna.fbcdn.net/v/t39.30808-6/649406170_27014398918148288_1312281414241463916_n.jpg?stp=dst-jpg_tt6&cstp=mx638x960&ctp=p526x296&_nc_cat=108&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHg8ZWKJyhnj7ZttjxpUsgalPzaJsvhvGyU_Nomy-G8bC790HWoClmJM2a8Jzw_oLA&_nc_ohc=2L3nKdAbHbYQ7kNvwHZ-JfW&_nc_oc=AdqAQzG0OomADf--lyGuPwWYn74KRiMarSMPpOky09KGKbT1wbl6WP8kmxrztHdQEmk&_nc_zt=23&_nc_ht=scontent.facc6-1.fna&_nc_gid=NpNPaXZIKvQ4rbtE9GYL1g&_nc_ss=7b3a8&oh=00_AQX388ACLatEBGzm7osYsIf71cWlMFCLRX6_vObsIUFyqw&oe=6B138C54',
  tributeBook:
    'https://scontent.facc1-1.fna.fbcdn.net/v/t39.30808-6/648527721_26943524715235709_6439989345203411661_n.jpg?stp=dst-jpg_tt6&cstp=mx1365x2048&ctp=p526x296&_nc_cat=102&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeHAseQ_BpkYtvThCEqQFuHXd6PCR-YPWdJ3o8JH5g9Z0jcIODDpEefrDf0PG5KHiSw&_nc_ohc=rWVW3N85pOgQ7kNvwHB0VEI&_nc_oc=AdpyKLzgmCRw0rmt7DiFidbUCuyBt5Gq5mJQLyF2rpB_jNAB0pExTNiglkcqO_Jqcyk&_nc_zt=23&_nc_ht=scontent.facc1-1.fna&_nc_gid=ZFJ_pOkKIaCP_M1mtLS9Xw&_nc_ss=7b3a8&oh=00_AQWHoQ0KgHITUR4pm6DTmSIab-qUgQwiNOtdp0Q8ed_N7A&oe=6B139472',
  handshake:
    'https://scontent.facc6-1.fna.fbcdn.net/v/t39.30808-6/927884073_10238775423016876_7161429525616818247_n.jpg?stp=dst-jpg_tt6&cstp=mx1398x1610&ctp=s590x590&_nc_cat=103&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=833d8c&_nc_eui2=AeGsWnol34_SXMZ6k0kSG14qflqPDnDjHAh-Wo8OcOMcCK_TPZOtwnYK7fp-dta6ngw&_nc_ohc=VIuAvTpDbO8Q7kNvwEfIgP7&_nc_oc=AdoKEXU5pZMdmpvKXKht6k-j9KYu_S2sAmGYv4m3sGw8N_N_XwMZpmDUiAj3CSOBq80&_nc_zt=23&_nc_ht=scontent.facc6-1.fna&_nc_gid=sRqV_WVdmHr1HMIVikl4xQ&_nc_ss=7b3a8&oh=00_AQXwyZ8J1RJzI7XgOwXUY69ZgyPKjfPIqASizkXrpFQTbg&oe=6B13AD2F',
};

// ============================================
// ORIGINAL ARTICLE DATA (preserved exactly)
// ============================================
const mockPosts = [
  {
    id: '1',
    title: 'NCA and CPA Deepen Dialogue on Consumer Protection',
    excerpt:
      'August 14, 2025 – The Acting Director General of the National Communications Authority (NCA), Rev. Ing. Edmund Yirenkyi Fianko, has met the Chief Executive Officer of the Consumer Protection Agency (CPA)...',
    content: `
      <p class="mb-4">August 14, 2025 – The Acting Director General of the National Communications Authority (NCA), Rev. Ing. Edmund Yirenkyi Fianko, has met the Chief Executive Officer of the Consumer Protection Agency (CPA), Mr. Kofi Kapito, marking their first official meeting since his appointment.</p>
      <p class="mb-4">Rev. Ing. Fianko and Mr. Kofi Kapito discussed issues. The meeting provided an opportunity for the CEO of the CPA to congratulate the Ag. Director General on his appointment and to strengthen collaboration between the two institutions in addressing pressing consumer concerns within the communications sector.</p>
      <p class="mb-4">Their discussions focused on issues such as quality of service and the terms and conditions of telecom products and services. Rev. Ing. Fianko outlined interventions the NCA had implemented, reaffirming the Authority's commitment to safeguarding consumer interests and enhancing service delivery in the communications sector.</p>
      <p class="mb-4">Accompanying Mr. Kapito was Mr. Benjamin Akoto, Head of Complaints at the CPA.</p>
      <p class="mb-4">A group photograph of some NCA Management Staff and the CPA delegation.</p>
    `,
    category: 'Lifestyle',
    image: ncaImage,
    images: [ncaImage],
    slug: 'nca-cpa-dialogue',
    updatedAt: '2025-08-14T14:30:00.000Z',
  },
  {
    id: '2',
    title: 'NCA Meets with Consumer Protection Agency to Address Industry Concerns',
    excerpt:
      'The National Communications Authority (NCA) recently hosted a meeting with the Consumer Protection Agency (CPA) to discuss pressing issues and complaints within the telecoms and communications industry...',
    content: `
      <p class="mb-4">The National Communications Authority (NCA) recently hosted a meeting with the Consumer Protection Agency (CPA) to discuss pressing issues and complaints within the telecoms and communications industry. The CPA, a key stakeholder, represents consumer interests and works to ensure their rights are protected.</p>
      <p class="mb-4">During the meeting, the CPA congratulated Rev. Ing. Edmund Yirenkyi Fianko on his appointment as the Acting Director-General of the NCA. The agency also raised concerns about network congestion and the availability of pre-registered SIM cards on the open market.</p>
      <p class="mb-4">The CPA urged the NCA to resume publishing quarterly Quality of Service (QoS) reports to provide consumers with insights into service provider performance, enabling informed decisions about telecom services.</p>
      <p class="mb-4">The meeting highlights the NCA's commitment to collaborating with stakeholders to address consumer concerns and improve service quality.</p>
    `,
    category: 'Lifestyle',
    image: industryImage,
    images: [industryImage, industryImage1, industryImage2, industryImage3, industryImage4],
    slug: 'nca-cpa-industry-meeting',
    updatedAt: '2025-08-10T09:15:00.000Z',
  },
  {
    id: '3',
    title: 'CONSUMER PROTECTION AGENCY TELLS DSTV/GOtv SUBSCRIBERS TO #SwitchOffTheirDstv/Gotv',
    excerpt:
      'In a bold move, the Consumer Protection Agency (CPA) is urging all DSTV and GOtv subscribers to cancel their subscriptions in protest of the recent price hikes...',
    content: `
      <p class="mb-4">In a bold move, the Consumer Protection Agency (CPA) is urging all DSTV and GOtv subscribers to cancel their subscriptions in protest of recent price hikes, supporting Minister of Communications, Hon. Sam George, in a dispute with Multichoice Ghana over service costs.</p>
      <p class="mb-4">"We believe subscribers have the power to demand better services and fair prices," said the Head of CPA. "By exercising our purchasing power, we can send a strong message to Multichoice Ghana that we will no longer tolerate unfair pricing practices."</p>
      <p class="mb-4">The CPA's research indicates that most DSTV content is repetitive, making current prices unjustifiable. The agency urges subscribers to switch off their DSTV/GOtv subscriptions until Multichoice Ghana reduces prices.</p>
      <h2 class="text-xl font-semibold mt-6 mb-3">Join the movement:</h2>
      <h2 class="text-xl font-semibold mt-6 mb-3">#SwitchOffYourDstv/Gotv and demand fair prices for quality services!</h2>
      <h2 class="text-xl font-semibold mt-6 mb-3">What you can do:</h2>
      <p class="mb-4">- Cancel your DSTV/GOtv subscription if you're not satisfied with the current prices and service quality</p>
      <p class="mb-4">- Join the conversation on social media using #SwitchOffYourDstv/Gotv</p>
      <p class="mb-4">- Demand better services and fair prices from Multichoice Ghana</p>
      <h2 class="text-xl font-semibold mt-6 mb-3">The CPA's message is clear:</h2>
      <p class="mb-4">Consumers have the power to shape the market through their purchasing decisions. Will you join the movement and #SwitchOffYourDstv/Gotv?</p>
    `,
    category: 'Technology',
    image: dstvImage,
    images: [dstvImage],
    slug: 'cpa-dstv-protest',
    updatedAt: '2025-08-05T16:45:00.000Z',
  },
  {
    id: '4',
    title: 'Consumer Protection Agency Strengthens Ties with FDA',
    excerpt:
      'The CEO of the Consumer Protection Agency, Mr. Kofi Owusu Hene (popularly known as Kofi Kapito), paid a courtesy call on the FDA to discuss collaborative strategies...',
    content: `
      <p class="mb-4">In a bid to enhance consumer safety and well-being, the Chief Executive Officer of the Consumer Protection Agency (CPA), Mr. Kofi Owusu Hene (popularly known as Kofi Kapito), paid a courtesy call on the Food and Drugs Authority (FDA). The meeting aimed to explore collaborative strategies to protect the health and safety of Ghanaians.</p>
      <p class="mb-4">During the visit, Mr. Kofi Kapito and FDA officials discussed ways to intensify efforts in ensuring consumers have access to safe and quality products. The CPA and FDA are committed to working together to safeguard Ghanaian consumer interests and promote a healthier, safer marketplace.</p>
      <p class="mb-4">This development is expected to bolster the agencies' ongoing efforts to protect consumers from substandard products and services, contributing to the well-being of the Ghanaian populace.</p>
    `,
    category: 'Lifestyle',
    image: strengthImage,
    images: [strengthImage, strengthImage2, strengthImage3],
    slug: 'cpa-fda-collaboration',
    updatedAt: '2025-08-01T09:15:00.000Z',
  },
  {
    id: '5',
    title: 'Goshers and the Star Oil Brouhaha: A Fuel Dispute',
    excerpt:
      'A controversy has erupted between Ghanaian musician Goshers and Star Oil, a prominent fuel station chain, over allegations of fuel dispensing discrepancies. Here is a breakdown of the situation',
    content: `
    <h1>Goshers' Allegations</h1>
      <p class="mb-4">Goshers claimed he was short-changed at a Star Oil fuel station in Anyinase, near Elubo, Ghana. He alleged that he expected to spend about GHS 150 to fill his motorbike but ended up spending GHS 190.</p>
      <h1>Star Oil's Response</h1>
      <p class="mb-4">Star Oil responded to Goshers' allegations, stating that they conducted an investigation into the matter. The investigation included a review of CCTV footage and a 10-litre can test conducted via video call. The test results showed the fuel dispenser was accurately calibrated with measurements of 10.02 L, 10.03 L, and 10.04 L. Star Oil claimed Goshers was unaware of the industry-standard method for verifying pump accuracy.</p>
      <h1>Goshers' Rebuttal</h1>
      <p class="mb-4">Goshers later updated his stance, stating that he had spoken with the National Petroleum Authority (NPA) and appreciated their representative's approach. Star Oil's team contacted him and resolved the matter. However, Goshers criticized one Star Oil representative for unprofessional behavior, specifically for making threats.</p>
      <h1>Conclusion</h1>
      <p>The dispute between Goshers and Star Oil highlights the importance of transparency and customer service in the fuel industry. While Star Oil's investigation suggests their fuel dispensers are accurately calibrated, Goshers' experience raises concerns about customer treatment and communication. The NPA's involvement and Goshers' appreciation for their approach suggest that regulatory bodies can play a crucial role in resolving such disputes.

In a related development, the NPA is working on a Consumer and Public Complaints Procedure Guidelines to standardize how Petroleum Service Providers (PSPs) handle consumer complaints. These guidelines aim to provide a unified framework for resolving grievances and enhancing service delivery. Once finalized, the guidelines will be gazetted and implemented across all PSPs nationwide, promoting transparency, consumer satisfaction, and accountability in Ghana's petroleum downstream industry.

The incident serves as a reminder for fuel stations to prioritize customer satisfaction and for customers to be aware of their rights and industry-standard practices. With the NPA's efforts to develop consumer guidelines, consumers can look forward to improved service delivery and dispute resolution mechanisms.</p>
    `,
    category: 'Lifestyle',
    image: controversy,
    images: [controversy, controversy1, controversy2],
    slug: 'goshers-star-oil-dispute',
    updatedAt: '2025-07-05T09:15:00.000Z',
  },
  {
    id: '6',
    title: 'NCA and Multichoice Ghana To Resolve DSTV Pricing Issue',
    excerpt:
      'Accra, Sept 7 - The National Communications Authority (NCA) has received a response from Multichoice Ghana regarding the companys notice of intention to suspend its authorization and request c ...',
    content: `
      <p class="mb-4">Key Developments:
- Stakeholder Committee Formation: Multichoice Ghana agrees to participate in a Stakeholder Committee to evaluate DSTV pricing in Ghana, as directed by the Minister for Communication, Digital Technology and Innovation.
- Outcome Determination: The outcome of the Stakeholder Committee's work will be determined upon completion.
- Respect for Laws: Multichoice Ghana has confirmed it will respect due process and Ghana's laws.
- First Meeting: The Stakeholder Committee's first meeting is scheduled for Monday, September 8, 2025.</p>
      <p class="mb-4">In a related development, the Consumer Protection Agency (CPA) had earlier called on customers to boycott DSTV and GoTV to pressure Multichoice Ghana to reduce its prices. The CPA's CEO, Kofi Kapito, urged subscribers to disconnect their subscriptions to send a strong message to the company.</p>
      <h1>Background:</h1>
      <p class="mb-4">The Ministry of Communications, Digital Technology and Innovation had given MultiChoice Ghana a 14-day ultimatum to resolve public concerns over the cost of its DSTV services. The Minister, Sam George, rejected MultiChoice's request for a 30-day extension, emphasizing that Ghanaian consumers couldn't continue to bear what many consider unfair charges.</p>
    `,
    category: 'Lifestyle',
    image: ncap,
    images: [ncap, ncap2],
    slug: 'nca-multichoice-resolution',
    updatedAt: '2025-09-07T09:15:00.000Z',
  },
  {
    id: '7',
    title: 'CPA SLAMS PURC OVER "UNREALISTIC" TARIFF HIKES',
    excerpt:
      'Accra, december 4- Consumer Protection Agency Demands Withdrawal of Water and Electricity Tariff Increases',
    content: `
      <p class="mb-4">The Consumer Protection Agency (CPA) has expressed shock and disappointment over the recent announcement by the Public Utilities Regulatory Commission (PURC) to increase water and electricity tariffs by 15.92% and 9.82% respectively, effective January 1, 2026.

In a statement, the CPA described the decision as "unrealistic" and questioned the rationale behind passing on the costs of galamsey cleanup to consumers. "It is shocking and bizarre that consumers are expected to bear the cost of addressing a problem caused by illegal mining activities, which is the government's responsibility to regulate," the statement read.

The CPA also criticized PURC for failing to address inefficiencies within utility service providers, citing ECG's overspending and transmission losses as examples. The agency expressed concern over the lack of plans to recover debts owed by state-owned institutions to ECG and Ghana Water, which affects their financial stability.

"We demand that PURC withdraw the announced tariff increases and engage stakeholders to find better solutions to the inefficiencies plating the sector," the CPA stated.

The agency highlighted the plight of consumers who continue to suffer from poor service delivery, including water rationing and lack of access to clean water in major cities.

The CPA has posed key questions to PURC, seeking clarification on how the agency plans to address the challenges facing the sector.

The statement concluded with a warning that consumers will not accept unjustified tariff increases without a comprehensive plan to improve service delivery.
</p>
     <h1>CPA DEMANDS:</h1>
     <p class="mb-4">
  <ul class="list-disc ml-6">
    <li>Withdrawal of tariff increases</li>
    <li>Engagement with stakeholders to address inefficiencies</li>
    <li>Plans to recover debts owed by state-owned institutions</li>
    <li>Improved service delivery</li>
  </ul>
</p>
<h1>KEY ISSUES:</h1>
<p class="mb-4">
  <ul class="list-disc ml-6">
    <li>Unfair burden on consumers for galamsey cleanup costs</li>
    <li>Inefficiencies in utility service providers not addressed</li>
    <li>Lack of plans to recover debts owed by state-owned institutions</li>
  </ul>
</p>
    `,
    category: 'Lifestyle',
    image: hmm1,
    images: [hmm1, hmm2],
    slug: 'nca-multichoice-resolution',
    updatedAt: '2025-12-04T09:15:00.000Z',
  },
  {
    id: '8',
    title: 'FDA CALLS FOR BAN ON LEAD-LADEN "DADESEN" COOKING POTS OVER HEALTH CONCERNS',
    excerpt:
      'Accra, december 10- The Food and Drugs Authority (FDA) is sounding the alarm on locally manufactured cooking pots, known as "Dadesen", due to high levels of lead used in their production. ',
    content: `
      <p class="mb-4">The Food and Drugs Authority (FDA) is sounding the alarm on locally manufactured cooking pots, known as "Dadesen", due to high levels of lead used in their production. The FDA's Eastern Regional Manager, Mrs. Anita Owusu-Kuffour, revealed this during a stakeholder engagement in Somanya, warning that the lead poses serious health risks, including Parkinson's disease, kidney failure, and cancer.
The FDA's market surveillance found that some local metalworkers add lead to soften metals during production, often unaware of the health implications. Even coated versions are not safe, as the protective layer can wear off, exposing users to heavy metals.
Mrs. Owusu-Kuffour advised the public to switch to high-quality stainless-steel cookware, citing its safety and durability. The FDA assures the public of its continued monitoring and engagement with local artisans to ensure compliance with safety standards.
Dadesen pots may contain lead, posing health risks.
Switch to stainless steel cookware, FDA advises.
</p>
    `,
    category: 'Lifestyle',
    image: joy1,
    images: [joy1],
    slug: 'nca-multichoice-resolution',
    updatedAt: '2025-10-10T09:15:00.000Z',
  },
  {
    id: '9',
    title: 'STAR OIL LAUNCHES "FUEL NOW, PAY LATER" INITIATIVE, REVOLUTIONIZING FUEL PURCHASES FOR COMMERCIAL DRIVERS.',
    excerpt:
      'Accra, december 10- Star Oil is encouraging other oil marketing companies to adopt similar credit-enabled solutions, and drivers can expect to see the rollout at selected Star Oil stations soon.',
    content: `
      <p class="mb-4">
Star Oil has launched a game-changing initiative called "Fuel Now, Pay Later" that allows commercial drivers to buy fuel on credit using their Ghana card and individualized credit scoring system. This move is expected to provide much-needed financial relief to thousands of drivers across Ghana.
Here's how it works: drivers download the myCredit Score app, register, and verify their account with their Ghana card. They can then buy fuel on credit at selected Star Oil outlets and pay later via mobile money. The credit limit is determined by the individual's credit rating
Former Vice President Dr Mahamudu Bawumia praised the initiative, stating it's a practical example of how digital infrastructure can empower citizens and stimulate economic growth. The launch is part of Ghana's broader push for individualized credit ratings, enabling products and services to offer credit based on verified creditworthiness

Star Oil is encouraging other oil marketing companies to adopt similar credit-enabled solutions, and drivers can expect to see the rollout at selected Star Oil stations soon.
</p>
    `,
    category: 'Lifestyle',
    image: star1,
    images: [star1],
    slug: 'nca-multichoice-resolution',
    updatedAt: '2025-12-10T09:15:00.000Z',
  },
];

// ============================================
// MEMORIAL SLIDER DATA
// ============================================
const tributeSlides = [
  {
    image: KOFI_IMAGES.portrait,
    eyebrow: 'IN LOVING MEMORY',
    title: 'Remembering Kofi Kapito',
    subtitle: 'A voice for Ghanaian consumers. A legacy that lives on.',
    position: 'center 20%',
  },
  {
    image: KOFI_IMAGES.family,
    eyebrow: 'A LIFE REMEMBERED WITH LOVE',
    title: 'Beyond the Public Figure',
    subtitle: 'Honouring the father, family man, friend and mentor.',
    position: 'center 35%',
  },
  {
    image: KOFI_IMAGES.handshake,
    eyebrow: 'HIS LEGACY LIVES ON',
    title: 'The Fight for Consumers Continues',
    subtitle:
      'His contribution to consumer advocacy will continue to inspire generations.',
    position: 'center 30%',
  },
];

// Small strip of memorial images used in the legacy section
const memorialGallery = [
  { src: KOFI_IMAGES.portrait, alt: 'Kofi Kapito portrait' },
  { src: KOFI_IMAGES.handshake, alt: 'Kofi Kapito in the community' },
  { src: KOFI_IMAGES.legacyAlt, alt: 'Kofi Kapito legacy' },
  { src: KOFI_IMAGES.family, alt: 'Kofi Kapito with family' },
];

const formatDate = (
  date,
  options = { year: 'numeric', month: 'long', day: 'numeric' }
) => new Date(date).toLocaleDateString('en-GH', options);

const Home = () => {
  // Slider
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isSliderPaused, setIsSliderPaused] = useState(false);
  const [heroImageLoaded, setHeroImageLoaded] = useState({});

  // Articles
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedPost, setSelectedPost] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const modalRef = useRef(null);

  // Tribute modal
  const [isTributeOpen, setIsTributeOpen] = useState(false);

  const posts = useMemo(
    () => [...mockPosts].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)),
    []
  );

  const latestPost = posts[0] ?? null;
  const categories = useMemo(
    () => ['All', ...new Set(posts.map((p) => p.category).filter(Boolean))],
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return posts.filter((post) => {
      const catMatch = activeCategory === 'All' || post.category === activeCategory;
      const searchMatch =
        !q || `${post.title} ${post.excerpt} ${post.category}`.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [posts, searchTerm, activeCategory]);

  // Slider auto-advance
  useEffect(() => {
    if (isSliderPaused) return undefined;
    const iv = window.setInterval(() => {
      setCurrentSlide((c) => (c + 1) % tributeSlides.length);
    }, 7000);
    return () => window.clearInterval(iv);
  }, [isSliderPaused]);

  const goToNext = useCallback(() => {
    setCurrentSlide((c) => (c + 1) % tributeSlides.length);
  }, []);
  const goToPrev = useCallback(() => {
    setCurrentSlide((c) => (c - 1 + tributeSlides.length) % tributeSlides.length);
  }, []);

  const openTributeModal = useCallback(() => setIsTributeOpen(true), []);
  const closeTributeModal = useCallback(() => setIsTributeOpen(false), []);

  const openModal = useCallback((post) => {
    setSelectedPost(post);
    setCurrentImageIndex(0);
    setIsModalOpen(true);
  }, []);
  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedPost(null);
    setCurrentImageIndex(0);
  }, []);

  const nextImage = useCallback(() => {
    if (!selectedPost?.images?.length) return;
    setCurrentImageIndex((i) => (i + 1) % selectedPost.images.length);
  }, [selectedPost]);
  const prevImage = useCallback(() => {
    if (!selectedPost?.images?.length) return;
    setCurrentImageIndex(
      (i) => (i - 1 + selectedPost.images.length) % selectedPost.images.length
    );
  }, [selectedPost]);

  // Article modal: scroll lock + keyboard nav
  useEffect(() => {
    if (!isModalOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight' && selectedPost?.images?.length > 1) nextImage();
      if (e.key === 'ArrowLeft' && selectedPost?.images?.length > 1) prevImage();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isModalOpen, selectedPost, closeModal, nextImage, prevImage]);

  const handleOverlayClick = (e) => {
    if (e.target === modalRef.current) closeModal();
  };

  const isDefaultListing = !searchTerm.trim() && activeCategory === 'All';
  const visiblePosts =
    latestPost && isDefaultListing
      ? filteredPosts.filter((p) => p.id !== latestPost.id)
      : filteredPosts;

  return (
    <div className="min-h-screen bg-[#f8f7f3] text-gray-900">
      <style>{`
        html { scroll-behavior: smooth; }
        @keyframes memorialZoom { from { transform: scale(1.03); } to { transform: scale(1.13); } }
        @keyframes memorialText { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes shimmer { 0% { background-position: -1000px 0; } 100% { background-position: 1000px 0; } }
        .memorial-image { animation: memorialZoom 9s ease-out forwards; }
        .memorial-text { animation: memorialText 1.1s ease-out forwards; }
        .memorial-slide { transition: opacity 1.4s ease-in-out; }
        .skeleton-shimmer { background: linear-gradient(90deg, #2a2620 0%, #3a342a 50%, #2a2620 100%); background-size: 1000px 100%; animation: shimmer 2s infinite linear; }
        @media (prefers-reduced-motion: reduce) {
          .memorial-image, .memorial-text, .skeleton-shimmer { animation: none !important; }
          .memorial-slide { transition: none !important; }
          html { scroll-behavior: auto; }
        }
      `}</style>

      {/* =========================================
          NAV
      ========================================= */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between h-20">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-teal-800 flex items-center justify-center text-white font-bold text-lg">
                CPA
              </div>
              <div>
                <h2 className="font-bold text-gray-900 text-sm sm:text-base">
                  Consumer Protection Agency
                </h2>
                <p className="text-xs text-gray-500">Protecting Consumer Rights</p>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-8 text-sm font-medium">
              <a href="#memorial" className="hover:text-teal-700 transition">Memorial</a>
              <a href="#legacy" className="hover:text-teal-700 transition">His Legacy</a>
              <a href="#news" className="hover:text-teal-700 transition">News & Updates</a>
              <Link to="/search" className="hover:text-teal-700 transition">All Articles</Link>
              <button
                type="button"
                onClick={openTributeModal}
                className="bg-teal-800 text-white px-5 py-3 rounded-md hover:bg-teal-900 transition"
              >
                Write a Tribute
              </button>
            </div>

            <button
              type="button"
              onClick={openTributeModal}
              className="md:hidden bg-teal-800 text-white px-4 py-2 rounded-md text-sm"
            >
              Write Tribute
            </button>
          </div>
        </div>
      </nav>

      {/* =========================================
          HERO MEMORIAL SLIDER
      ========================================= */}
      <section
        id="memorial"
        className="relative h-[680px] sm:h-[740px] lg:h-[800px] overflow-hidden bg-[#171411] text-white"
        onMouseEnter={() => setIsSliderPaused(true)}
        onMouseLeave={() => setIsSliderPaused(false)}
        onFocus={() => setIsSliderPaused(true)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) setIsSliderPaused(false);
        }}
        aria-label="Kofi Kapito memorial slideshow"
      >
        {tributeSlides.map((slide, index) => (
          <div
            key={index}
            aria-hidden={currentSlide !== index}
            className={`memorial-slide absolute inset-0 ${
              currentSlide === index ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            {!heroImageLoaded[index] && (
              <div className="absolute inset-0 skeleton-shimmer" aria-hidden="true" />
            )}
            <img
              src={slide.image}
              alt={index === 1 ? 'Family tribute collage in memory of Kofi Kapito' : 'Portrait of Kofi Kapito'}
              onLoad={() => setHeroImageLoaded((p) => ({ ...p, [index]: true }))}
              className={`memorial-image absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
                heroImageLoaded[index] ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ objectPosition: slide.position }}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/92 via-black/60 to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

            <div
              key={`text-${currentSlide}`}
              className="memorial-text relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 h-full flex items-center"
            >
              <div className="max-w-3xl">
                <div className="flex items-center gap-4 mb-7">
                  <div className="w-14 h-[2px] bg-[#d7b66b]" />
                  <p className="text-[#e4c77e] uppercase tracking-[0.3em] text-xs sm:text-sm font-semibold">
                    {slide.eyebrow}
                  </p>
                </div>
                <p className="font-serif italic text-xl sm:text-2xl text-gray-200 mb-3">
                  A tribute to
                </p>
                <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
                  {slide.title}
                </h1>
                <p className="mt-7 text-lg sm:text-xl text-gray-200 leading-relaxed max-w-2xl">
                  {slide.subtitle}
                </p>
                <div className="flex flex-wrap gap-4 mt-10">
                  <button
                    type="button"
                    onClick={openTributeModal}
                    className="bg-[#d7b66b] text-[#211b10] px-8 py-4 font-bold uppercase tracking-wider text-sm hover:bg-[#edcf8b] hover:-translate-y-0.5 transition duration-300 shadow-xl"
                  >
                    Write a Tribute →
                  </button>
                  <a
                    href="#legacy"
                    className="border border-white/70 px-8 py-4 font-semibold uppercase tracking-wider text-sm hover:bg-white hover:text-gray-900 transition duration-300"
                  >
                    Discover His Legacy
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={goToPrev}
          aria-label="Previous slide"
          className="absolute left-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/15 backdrop-blur-md border border-white/30 hover:bg-white/30 transition"
        >
          <span className="text-2xl">‹</span>
        </button>
        <button
          onClick={goToNext}
          aria-label="Next slide"
          className="absolute right-5 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/15 backdrop-blur-md border border-white/30 hover:bg-white/30 transition"
        >
          <span className="text-2xl">›</span>
        </button>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-3">
          {tributeSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              aria-current={currentSlide === i ? 'true' : undefined}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                currentSlide === i ? 'w-12 bg-[#d7b66b]' : 'w-6 bg-white/60 hover:bg-white'
              }`}
            />
          ))}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1.5 flex z-20">
          <div className="bg-red-600 flex-1" />
          <div className="bg-yellow-400 flex-1" />
          <div className="bg-green-700 flex-1" />
        </div>
      </section>

      {/* =========================================
          LEGACY SECTION
      ========================================= */}
      <section id="legacy" className="py-20 lg:py-28 bg-[#faf9f5]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-[#9b793d] font-bold">
                A Life. A Voice. A Legacy.
              </p>
              <h2 className="mt-6 font-serif text-4xl sm:text-5xl leading-tight text-gray-900">
                His voice stood up for the Ghanaian consumer.
              </h2>
              <div className="w-20 h-1 bg-[#d7b66b] mt-8" />
              <p className="mt-8 text-lg text-gray-600 leading-8">
                Kofi Kapito was a prominent figure in Ghana's consumer protection
                movement. Through his public advocacy, he championed the rights and
                interests of consumers.
              </p>
              <p className="mt-5 text-lg text-gray-600 leading-8">
                We remember his contribution, his courage to speak for consumers,
                and the legacy of advocacy he leaves behind.
              </p>
              <p className="mt-5 font-serif italic text-xl text-[#94753e]">
                His work remains an inspiration.
              </p>
              <button
                type="button"
                onClick={openTributeModal}
                className="inline-flex mt-9 items-center gap-3 text-[#82652f] font-bold uppercase tracking-wider text-sm border-b-2 border-[#d7b66b] pb-3 hover:text-teal-800 transition"
              >
                Share Your Memories →
              </button>
            </div>

            <div className="relative">
              <div className="absolute -top-4 -right-4 w-full h-full border-2 border-[#d7b66b]" />
              <img
                src={KOFI_IMAGES.family}
                alt="Family photographs celebrating the life of Kofi Kapito"
                className="relative w-full shadow-2xl object-cover aspect-[4/3]"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <p className="text-center mt-5 text-sm italic text-gray-500 font-serif">
                A life remembered with love.
              </p>
            </div>
          </div>

          {/* NEW: memorial photo strip — 4 additional Kofi Kapito images */}
          <div className="mt-20">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-[2px] bg-[#d7b66b]" />
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#9b793d]">
                Moments Remembered
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {memorialGallery.map((img, i) => (
                <figure
                  key={i}
                  className="group relative overflow-hidden rounded-lg bg-gray-100 aspect-[4/5]"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          TRIBUTE CTA BANNER
      ========================================= */}
      <section className="relative overflow-hidden bg-[#211e19] text-white py-16">
        {/* Soft background image tint */}
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{ backgroundImage: `url(${KOFI_IMAGES.tributeBook})` }}
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#211e19] via-[#211e19]/95 to-[#211e19]/80" />

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="max-w-2xl">
              <p className="text-[#d7b66b] uppercase tracking-[0.25em] text-xs font-bold">
                THE COMMUNITY TRIBUTE BOOK
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl mt-4">
                Share a Memory. Honour a Legacy.
              </h2>
              <p className="mt-5 text-gray-300 leading-7">
                Friends, colleagues, family members and the public are invited to
                share their memories and messages in honour of Kofi Kapito.
              </p>
              <p className="mt-3 text-gray-400 text-sm">
                All submitted tributes will be reviewed before publication.
              </p>
            </div>
            <button
              type="button"
              onClick={openTributeModal}
              className="shrink-0 bg-[#d7b66b] text-[#211b10] px-9 py-5 font-bold uppercase tracking-wider hover:bg-[#edcf8b] transition duration-300 shadow-xl"
            >
              Write Your Tribute →
            </button>
          </div>
        </div>
      </section>

      {/* =========================================
          FEATURED LATEST POST
      ========================================= */}
      {latestPost && (
        <section
          id="latest-story"
          className="scroll-mt-8 mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16 lg:py-20"
        >
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#96763a]">
                THE WORK CONTINUES
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl tracking-tight text-gray-900">
                Featured Consumer Story
              </h2>
            </div>
            <Link
              to="/search"
              className="text-sm font-bold text-teal-700 transition hover:text-teal-900"
            >
              All articles →
            </Link>
          </div>
          <article className="grid overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm lg:grid-cols-[1.08fr_0.92fr]">
            <div className="relative min-h-[280px] overflow-hidden bg-gray-200 lg:min-h-[440px]">
              <img
                src={latestPost.image}
                alt={latestPost.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
              />
              <span className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-teal-800 shadow-sm">
                {latestPost.category}
              </span>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
              <p className="text-sm font-medium text-gray-500">
                {formatDate(latestPost.updatedAt)}
                <span className="mx-2 text-gray-300">•</span> Latest update
              </p>
              <h3 className="mt-5 font-serif text-2xl font-bold leading-tight tracking-tight text-gray-900 sm:text-3xl">
                {latestPost.title}
              </h3>
              <p className="mt-5 text-base leading-7 text-gray-600">
                {latestPost.excerpt}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openModal(latestPost)}
                  className="inline-flex items-center gap-3 rounded-full bg-teal-800 px-6 py-3 text-sm font-bold text-white transition hover:bg-teal-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2"
                >
                  Read the story →
                </button>
                <span className="text-xs font-medium text-gray-400">
                  A consumer protection update
                </span>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* =========================================
          STORY LIBRARY
      ========================================= */}
      <main id="news" className="scroll-mt-8 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#96763a]">
                NEWS & INSIGHTS
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl tracking-tight text-gray-900">
                Consumer Stories & Updates
              </h2>
              <p className="mt-3 text-base leading-7 text-gray-500">
                Explore developments, public updates and stories about consumer
                issues in Ghana.
              </p>
            </div>
            <Link
              to="/search"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-gray-300 px-5 py-3 text-sm font-bold text-gray-700 transition hover:border-teal-700 hover:text-teal-800"
            >
              Open article search ↗
            </Link>
          </div>

          <div className="mt-9 flex flex-col gap-4 border-y border-gray-200 py-5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" aria-label="Filter stories by category">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setActiveCategory(c)}
                  aria-pressed={activeCategory === c}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2 ${
                    activeCategory === c
                      ? 'bg-teal-800 text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="relative block w-full md:max-w-xs">
              <span className="sr-only">Search consumer stories</span>
              <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-gray-400">
                ⌕
              </span>
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search stories..."
                className="w-full rounded-full border border-gray-300 bg-white py-3 pl-11 pr-4 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-100"
              />
            </label>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <p className="text-sm text-gray-500">
              Showing <span className="font-bold text-gray-800">{visiblePosts.length}</span>{' '}
              {visiblePosts.length === 1 ? 'story' : 'stories'}
            </p>
            {(searchTerm || activeCategory !== 'All') && (
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setActiveCategory('All');
                }}
                className="text-sm font-semibold text-teal-700 hover:text-teal-900"
              >
                Clear filters
              </button>
            )}
          </div>

          {visiblePosts.length > 0 ? (
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visiblePosts.map((post) => (
                <article
                  key={post.id}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-xl hover:shadow-gray-200/70"
                >
                  <div className="relative h-56 overflow-hidden bg-gray-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wide text-teal-800">
                      {post.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-medium text-gray-400">
                      {formatDate(post.updatedAt, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                    <h3 className="mt-3 line-clamp-2 font-serif text-xl font-bold leading-snug text-gray-900">
                      {post.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-gray-600">
                      {post.excerpt}
                    </p>
                    <button
                      type="button"
                      onClick={() => openModal(post)}
                      className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-bold text-teal-800 transition group-hover:gap-3 hover:text-teal-900 focus:outline-none focus:underline"
                    >
                      Read article →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-gray-300 bg-[#faf9f5] px-6 py-16 text-center">
              <p className="text-lg font-bold text-gray-800">
                No stories match your search.
              </p>
              <p className="mt-2 text-sm text-gray-500">
                Try another keyword or choose a different category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchTerm('');
                  setActiveCategory('All');
                }}
                className="mt-5 rounded-full bg-teal-800 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-900"
              >
                Show all stories
              </button>
            </div>
          )}
        </div>
      </main>

      {/* =========================================
          CPA CTA
      ========================================= */}
      <section className="bg-[#f8f7f3] px-6 py-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-teal-800 via-teal-700 to-slate-900 px-6 py-10 text-center text-white shadow-xl sm:px-12 sm:py-14">
          <CallToAction />
        </div>
      </section>

      {/* =========================================
          FOOTER
      ========================================= */}
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-7 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
          <p>Consumer Protection Agency · Ghana</p>
          <div className="flex flex-wrap gap-5 font-semibold">
            <a href="#memorial" className="hover:text-teal-700">Memorial ↑</a>
            <a href="#legacy" className="hover:text-teal-700">His Legacy</a>
            <a href="#news" className="hover:text-teal-700">News & Updates</a>
            <button
              type="button"
              onClick={openTributeModal}
              className="hover:text-teal-700"
            >
              Write a Tribute
            </button>
          </div>
        </div>
      </footer>

      {/* =========================================
          ARTICLE MODAL
      ========================================= */}
      {isModalOpen && selectedPost && (
        <div
          ref={modalRef}
          onClick={handleOverlayClick}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-3 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <article className="flex max-h-[94vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
            <header className="flex items-start justify-between gap-5 border-b border-gray-200 px-5 py-5 sm:px-8">
              <div className="min-w-0">
                <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
                  {selectedPost.category}
                </span>
                <h2
                  id="modal-title"
                  className="mt-3 text-xl font-bold leading-tight text-gray-900 sm:text-2xl"
                >
                  {selectedPost.title}
                </h2>
                <p className="mt-2 text-xs text-gray-500">
                  {formatDate(selectedPost.updatedAt)}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close article"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gray-100 text-2xl text-gray-600 transition hover:bg-gray-200 hover:text-gray-900"
              >
                ×
              </button>
            </header>

            <div className="overflow-y-auto px-5 py-6 sm:px-8">
              {selectedPost.images?.length > 0 && (
                <div className="relative mb-8 overflow-hidden rounded-xl bg-gray-100">
                  <img
                    src={selectedPost.images[currentImageIndex]}
                    alt={`${selectedPost.title} — image ${currentImageIndex + 1}`}
                    className="h-64 w-full object-cover sm:h-[420px]"
                  />
                  {selectedPost.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={prevImage}
                        aria-label="Previous image"
                        className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-xl text-gray-900 shadow-lg hover:bg-white"
                      >
                        ‹
                      </button>
                      <button
                        type="button"
                        onClick={nextImage}
                        aria-label="Next image"
                        className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-xl text-gray-900 shadow-lg hover:bg-white"
                      >
                        ›
                      </button>
                      <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-slate-950/45 px-3 py-2">
                        {selectedPost.images.map((_, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => setCurrentImageIndex(index)}
                            aria-label={`Show image ${index + 1}`}
                            aria-current={currentImageIndex === index ? 'true' : undefined}
                            className={`h-2 rounded-full transition-all ${
                              currentImageIndex === index ? 'w-6 bg-white' : 'w-2 bg-white/60'
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
              <div
                className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-teal-700"
                dangerouslySetInnerHTML={{ __html: selectedPost.content }}
              />
            </div>

            <footer className="flex items-center justify-between gap-4 border-t border-gray-200 bg-gray-50 px-5 py-4 sm:px-8">
              <span className="text-xs text-gray-500">
                Published {formatDate(selectedPost.updatedAt)}
              </span>
              <button
                type="button"
                onClick={closeModal}
                className="rounded-full bg-teal-800 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-teal-900"
              >
                Close article
              </button>
            </footer>
          </article>
        </div>
      )}

      {/* =========================================
          TRIBUTE MODAL (Supabase-backed)
      ========================================= */}
      <TributeModal isOpen={isTributeOpen} onClose={closeTributeModal} />
    </div>
  );
};

export default Home;