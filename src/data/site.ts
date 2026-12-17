// Everything the site says lives here. Change names, numbers, prices, areas and reviews
// in this file and every page picks it up.

export const site = {
  name: "Coombes Plumbing & Heating",
  shortName: "Coombes",
  tagline: "Plumbing and heating in south-east London",
  description:
    "Family plumbing and heating firm serving south-east London since 1998. Emergency repairs day and night, boilers, blocked drains, leaks and drain surveys, with prices published up front. Gas Safe registered.",
  phone: "020 7946 0148",
  phoneHref: "tel:+442079460148",
  emergencyNote: "Answered by a plumber, day or night",
  email: "office@coombesplumbing.example",
  address: {
    street: "Unit 4, Kirkdale Yard",
    city: "London",
    postal: "SE26 4QY",
    country: "GB",
  },
  // Sample registration number. Replace with your own before going live.
  license: "Gas Safe registered, number 000000 (sample)",
  insured: "Fully insured, £5m public liability",
  since: 1998,
  hours: [
    { days: "Monday to Friday", time: "7.30am to 6pm" },
    { days: "Saturday", time: "8am to 2pm" },
    { days: "Emergencies", time: "24 hours, every day" },
  ],
  nav: [
    { href: "/services", label: "Services" },
    { href: "/pricing", label: "Pricing" },
    { href: "/areas", label: "Areas" },
    { href: "/reviews", label: "Reviews" },
  ],
  quoteTopics: ["Blocked drain", "Boiler or hot water", "Leak or pipework", "Taps, toilet or shower", "Drain survey", "Something else"],
  urgency: ["Emergency, water is running now", "In the next day or two", "This week", "Planning ahead"],
};

export type Service = {
  slug: string;
  name: string;
  summary: string;
  jobs: string[];
  from: number;
  time: string;
};

export const services: Service[] = [
  {
    slug: "drains",
    name: "Blocked drains",
    summary:
      "Sinks, baths, showers and outside drains cleared with the right rods or jetter for the pipe, then run with hot water so you can see it flows before we leave.",
    jobs: ["Sink, bath and shower blockages", "Blocked toilets", "Outside drains and gullies", "High-pressure jetting for grease and roots"],
    from: 95,
    time: "Most blockages cleared in under an hour",
  },
  {
    slug: "water-heaters",
    name: "Boilers and hot water",
    summary:
      "Combi and system boilers serviced, repaired or replaced by Gas Safe registered engineers, with the old one taken away and the paperwork done. We carry the common parts on the van.",
    jobs: ["Breakdowns and repairs", "Annual boiler service", "Combi boiler replacement", "Hot water cylinders and immersion heaters"],
    from: 2450,
    time: "Most new combis fitted in a day",
  },
  {
    slug: "leaks",
    name: "Leaks and pipework",
    summary:
      "From a weeping joint under the sink to replumbing a whole house in copper or plastic. We find the leak first and show you before we lift a board.",
    jobs: ["Burst and frozen pipes", "Leak detection under floors and in walls", "Replumbing in copper or plastic", "Stopcock replacement"],
    from: 120,
    time: "Leak found on the first visit",
  },
  {
    slug: "fixtures",
    name: "Taps, toilets and showers",
    summary:
      "Taps, toilets, mixer showers, radiators and outside taps fitted level and sealed, with the old ones taken away.",
    jobs: ["Toilet repairs and replacements", "Kitchen and bathroom taps", "Mixer showers and shower pumps", "Frost-proof outside taps"],
    from: 110,
    time: "Bring your own or choose from ours",
  },
  {
    slug: "camera",
    name: "Drain CCTV surveys",
    summary:
      "A camera down the drain shows roots, cracks and collapses before anyone digs. You get the recording and a marked-up report the same day.",
    jobs: ["Surveys for house buyers", "Recurring blockages", "Tracing and depth marking", "Recording and written report"],
    from: 195,
    time: "Report and video the same day",
  },
];

// Pricing guide. Ranges are what most jobs land in; we confirm a fixed price before starting.
// All prices include VAT.
export const pricing = {
  callOut: { label: "Call-out (waived if we do the work)", price: 69 },
  hourly: { label: "Labour, per hour after the first", price: 72 },
  afterHours: { label: "Evenings, weekends and bank holidays", note: "Labour at 1.5 times the standard rate, no extra call-out charge" },
  jobs: [
    { job: "Clear a blocked sink, bath or shower", from: 95, to: 180 },
    { job: "Clear a blocked outside drain", from: 120, to: 260 },
    { job: "Replace a toilet (you supply it)", from: 180, to: 320 },
    { job: "Replace a kitchen tap", from: 120, to: 220 },
    { job: "Replace a combi boiler", from: 2450, to: 3600 },
    { job: "Annual boiler service", from: 85, to: 110 },
    { job: "Replace the stopcock", from: 160, to: 320 },
    { job: "Drain CCTV survey with report", from: 195, to: 295 },
    { job: "Replumb a three-bedroom house", from: 4800, to: 7500 },
  ],
  notes: [
    "Every price is fixed and agreed before we start. If the job grows, we stop and ask.",
    "Prices include VAT, and parts unless noted.",
    "New boilers are registered with Gas Safe and building control for you, at no extra cost.",
  ],
};

export const areas = [
  { town: "Sydenham", zips: ["SE26"], note: "Our yard is here" },
  { town: "Forest Hill", zips: ["SE23"] },
  { town: "Catford", zips: ["SE6"] },
  { town: "Crystal Palace", zips: ["SE19"] },
  { town: "Penge", zips: ["SE20"] },
  { town: "Beckenham", zips: ["BR3"] },
  { town: "Dulwich", zips: ["SE21", "SE22"] },
  { town: "Brockley", zips: ["SE4"] },
  { town: "Lewisham", zips: ["SE13"] },
  { town: "West Norwood", zips: ["SE27"] },
  { town: "South Norwood", zips: ["SE25"] },
  { town: "Bromley", zips: ["BR1", "BR2"] },
];

export const areaNote =
  "No travel charge anywhere in these postcodes. Just outside them? Call and ask, we often go a few miles further.";

// Sample reviews written for this template. Replace them with real ones from your customers.
export const reviews = [
  {
    name: "Dana K.",
    town: "Beckenham",
    job: "Boiler",
    date: "October 2026",
    text: "Our boiler packed up on a Sunday night. Dean was here by 9.40, got the heating going again and fitted the new part on Monday morning. The price was the one he quoted on the phone.",
  },
  {
    name: "Marcus T.",
    town: "Sydenham",
    job: "Outside drain",
    date: "September 2026",
    text: "They ran a camera after clearing the drain and showed us the roots by the boundary wall. No pressure to dig. We got the video emailed the same afternoon.",
  },
  {
    name: "Priya and Sam R.",
    town: "Forest Hill",
    job: "Replumb",
    date: "August 2026",
    text: "Whole house replumbed in three days. Dust sheets everywhere, floorboards put back neatly, and they showed us every stopcock and valve at the end.",
  },
  {
    name: "Helen O.",
    town: "Dulwich",
    job: "Leak",
    date: "July 2026",
    text: "Found a pinhole leak behind the shower wall without taking the whole wall down. One small hole, fixed and tiled over. Fair price and on time.",
  },
  {
    name: "Ray B.",
    town: "Bromley",
    job: "Boiler service",
    date: "June 2026",
    text: "Booked an annual service and they spotted a weeping valve before it became a problem. Clear explanation of both options and what each one cost.",
  },
  {
    name: "Ingrid L.",
    town: "Brockley",
    job: "Kitchen tap",
    date: "May 2026",
    text: "Small job, a kitchen tap, and they still turned up in the slot they gave me and cleaned up after. Will call again.",
  },
];

export const promises = [
  { title: "A plumber answers", text: "Call any hour and you talk to one of us, not a call centre." },
  { title: "Price before work", text: "You agree a fixed price before we pick up a tool." },
  { title: "Two-year guarantee on our work", text: "If our work fails, we come back and fix it at no charge." },
];

export const formatPrice = (n: number) => `£${n.toLocaleString("en-GB")}`;
