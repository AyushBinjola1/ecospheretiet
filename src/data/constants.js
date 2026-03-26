export const hostelItems = [
  {
    id: 'hoodie',
    name: 'The Fest Hoodie',
    icon: '🧥',
    category: 'Textile',
    lifecycle: [
      { stage: 'Cotton Farming', icon: '🌾', description: 'Grown using massive amounts of irrigation.', co2: 3, water: 2500, energy: 5 },
      { stage: 'Spinning & Dyeing', icon: '🧵', description: 'Chemical dyes polluting rivers.', co2: 8, water: 3000, energy: 15 },
      { stage: 'Stitching', icon: '✂️', description: 'Factory assembly and garment finishing.', co2: 4, water: 500, energy: 10 },
      { stage: 'Transport to Punjab', icon: '🚛', description: 'Shipped from factories in South India/Bangladesh.', co2: 5, water: 0, energy: 12 },
      { stage: '1-year Usage', icon: '🧺', description: 'Washed 50 times in hostel machines.', co2: 2, water: 400, energy: 8 },
      { stage: 'Landfill', icon: '🗑️', description: 'Thrown away, takes decades to decompose.', co2: 1, water: 0, energy: 0 }
    ],
    totalCO2: 23,
    totalWater: 6400,
    funFact: "It takes 6,400 liters of water to make one hoodie. That's enough to fill 42 standard bathtubs!",
    ecoAlternative: { name: 'Thrifted / Hand-me-down hoodie', co2Saved: 20, waterSaved: 6000 }
  },
  {
    id: 'laptop',
    name: 'The Assignment Machine',
    icon: '💻',
    category: 'Electronics',
    lifecycle: [
      { stage: 'Mining Rare Earth', icon: '⛏️', description: 'Extraction in Congo & Chile.', co2: 100, water: 40000, energy: 200 },
      { stage: 'Chip Fabrication', icon: '🖲️', description: 'High-energy semiconductor manufacturing in Taiwan.', co2: 200, water: 50000, energy: 400 },
      { stage: 'Assembly', icon: '🏭', description: 'Final build in Shenzhen factories.', co2: 80, water: 5000, energy: 150 },
      { stage: 'Shipping to India', icon: '🚢', description: 'Global freight and logistics.', co2: 35, water: 0, energy: 50 },
      { stage: '4-year Usage', icon: '🔋', description: 'Running 8 hours/day at TIET.', co2: 80, water: 2000, energy: 450 },
      { stage: 'E-Waste', icon: '📱', description: 'Improper disposal leaks toxic heavy metals.', co2: 20, water: 0, energy: 0 }
    ],
    totalCO2: 515,
    totalWater: 97000,
    funFact: "Your laptop contains minerals mined from 6 different continents before reaching your desk!",
    ecoAlternative: { name: 'Refurbished laptop', co2Saved: 350, waterSaved: 80000 }
  },
  {
    id: 'zomato',
    name: 'The Late-Night Zomato',
    icon: '🥡',
    category: 'Packaging',
    lifecycle: [
      { stage: 'Petroleum Extraction', icon: '🛢️', description: 'Drilling for crude oil for plastic.', co2: 0.2, water: 2, energy: 0.5 },
      { stage: 'Plastic Molding', icon: '🏭', description: 'Creating the disposable containers.', co2: 0.3, water: 8, energy: 1 },
      { stage: 'Food Prep', icon: '🔥', description: 'Cooking via commercial LPG.', co2: 0.1, water: 10, energy: 0.5 },
      { stage: 'Delivery', icon: '🛵', description: 'Bike delivery from 4km away.', co2: 0.15, water: 0, energy: 0.8 },
      { stage: 'Consumption', icon: '😋', description: 'Eaten in 15 minutes in the hostel.', co2: 0, water: 0, energy: 0 },
      { stage: 'Landfill', icon: '♻️', description: 'Plastic takes 450 years to degrade.', co2: 0, water: 0, energy: 0 }
    ],
    totalCO2: 0.75,
    totalWater: 20,
    funFact: "Over 3,000 late-night food deliveries happen daily at TIET. That's a mountain of plastic!",
    ecoAlternative: { name: 'Mess food + Reusable tiffin', co2Saved: 0.6, waterSaved: 15 }
  },
  {
    id: 'shower',
    name: 'The 15-Min Hot Shower',
    icon: '🚿',
    category: 'Water & Energy',
    lifecycle: [
      { stage: 'Groundwater Pumping', icon: '🚰', description: 'Pumped from a 200ft borewell.', co2: 0.1, water: 0, energy: 0.2 },
      { stage: 'Water Treatment', icon: '💧', description: 'Filtering and chlorination.', co2: 0.05, water: 0, energy: 0.1 },
      { stage: 'Geyser Heating', icon: '⚡', description: '2000W element running for 15 mins.', co2: 1.2, water: 0, energy: 2.5 },
      { stage: 'Usage', icon: '🛀', description: '150 Liters washed down the drain.', co2: 0, water: 150, energy: 0 },
      { stage: 'Drainage', icon: '🕳️', description: 'Gravity flow to sewers.', co2: 0, water: 0, energy: 0 },
      { stage: 'STP Processing', icon: '♻️', description: 'Sewage Treatment Plant processing.', co2: 0.05, water: 0, energy: 0.2 }
    ],
    totalCO2: 1.4,
    totalWater: 150,
    funFact: "Cutting your shower from 15 mins to 5 mins saves 100 liters of water and 1 kg of CO2!",
    ecoAlternative: { name: '5-min cold shower', co2Saved: 1.3, waterSaved: 100 }
  },
  {
    id: 'paper',
    name: 'End-Sem Answer Sheets',
    icon: '📝',
    category: 'Paper',
    lifecycle: [
      { stage: 'Tree Logging', icon: '🪓', description: 'Harvesting Eucalyptus trees.', co2: 0.5, water: 50, energy: 1 },
      { stage: 'Chemical Pulping', icon: '🧪', description: 'Breaking down wood fibers.', co2: 1.5, water: 300, energy: 5 },
      { stage: 'Paper Making', icon: '📜', description: 'Pressing and drying sheets.', co2: 0.8, water: 100, energy: 3 },
      { stage: 'Printing at TIET', icon: '🖨️', description: 'Bulk printing for 10,000 students.', co2: 0.2, water: 5, energy: 1 },
      { stage: '3-hour Exam', icon: '✍️', description: '20 sheets per student used.', co2: 0, water: 0, energy: 0 },
      { stage: 'Storage & Disposal', icon: '📦', description: 'Archived then recycled/burned.', co2: 0.2, water: 0, energy: 0.5 }
    ],
    totalCO2: 3.2,
    totalWater: 455,
    funFact: "A single semester's exams (200,000 sheets) requires cutting down 24 fully grown trees.",
    ecoAlternative: { name: 'Digital tablet exams', co2Saved: 3.0, waterSaved: 450 }
  },
  {
    id: 'maggi',
    name: 'The Midnight Maggi',
    icon: '🍜',
    category: 'Packaged Food',
    lifecycle: [
      { stage: 'Wheat Farming', icon: '🚜', description: 'Grown in Punjab farms.', co2: 0.1, water: 25, energy: 0.2 },
      { stage: 'Nestle Processing', icon: '🏭', description: 'Industrial cooking and dehydration.', co2: 0.2, water: 10, energy: 0.8 },
      { stage: 'Packaging', icon: '📦', description: 'Multi-layer non-recyclable plastic.', co2: 0.1, water: 2, energy: 0.3 },
      { stage: 'Distribution', icon: '🚚', description: 'Transported to local vendors.', co2: 0.05, water: 0, energy: 0.1 },
      { stage: 'Hostel Cooking', icon: '♨️', description: 'Illegal 800W heater for 5 mins.', co2: 0.15, water: 0.5, energy: 0.3 },
      { stage: 'Disposal', icon: '🗑️', description: 'Wrapper goes to landfill.', co2: 0, water: 0, energy: 0 }
    ],
    totalCO2: 0.6,
    totalWater: 37.5,
    funFact: "Over 2,000 packets of Maggi are consumed weekly in TIET hostels.",
    ecoAlternative: { name: 'Homemade khichdi in reusable container', co2Saved: 0.4, waterSaved: 10 }
  }
];

export const campusBuildings = [
  { id: 'nalanda', name: 'Nava Nalanda Library', position: [30.354, 76.362], roofArea: 20000, solarCapacity: 200, dailyGeneration: 800, currentConsumption: 1200, equivalent: "Powering all air conditioners on the ground floor.", treesEquivalent: 400, description: "The central hub of academic resources." },
  { id: 'gblock', name: 'G-Block Academic', position: [30.352, 76.365], roofArea: 15000, solarCapacity: 150, dailyGeneration: 600, currentConsumption: 950, equivalent: "Running 150 lab computers all day.", treesEquivalent: 300, description: "Heavy energy usage from computer labs and servers." },
  { id: 'hostelj', name: 'Hostel J (Boys)', position: [30.358, 76.368], roofArea: 8000, solarCapacity: 80, dailyGeneration: 320, currentConsumption: 850, equivalent: "Lighting up the entire hostel corridor for a month.", treesEquivalent: 160, description: "High nighttime energy drain." },
  { id: 'hostelh', name: 'Hostel H (Girls)', position: [30.356, 76.370], roofArea: 7500, solarCapacity: 75, dailyGeneration: 300, currentConsumption: 400, equivalent: "Providing all hot water in winters via solar.", treesEquivalent: 150, description: "Currently the most energy-efficient hostel." },
  { id: 'admin', name: 'Main Building Admin', position: [30.350, 76.360], roofArea: 12000, solarCapacity: 120, dailyGeneration: 480, currentConsumption: 600, equivalent: "Powering the administrative servers and offices.", treesEquivalent: 240, description: "Consistent daytime power demand." },
  { id: 'lhc', name: 'Lecture Hall Complex', position: [30.353, 76.364], roofArea: 18000, solarCapacity: 180, dailyGeneration: 720, currentConsumption: 1400, equivalent: "Running all projectors and sound systems continuously.", treesEquivalent: 360, description: "Massive auditoriums needing heavy climate control." }
];

export const hostelLeaderboard = [
  { name: 'Hostel H', energyPerCapita: 3.2, efficiency: 92, residents: 280, trend: 'down' },
  { name: 'Hostel I', energyPerCapita: 3.5, efficiency: 88, residents: 260, trend: 'stable' },
  { name: 'Hostel E', energyPerCapita: 3.8, efficiency: 85, residents: 300, trend: 'down' },
  { name: 'Hostel PG', energyPerCapita: 4.1, efficiency: 80, residents: 275, trend: 'up' },
  { name: 'Hostel M', energyPerCapita: 4.3, efficiency: 75, residents: 310, trend: 'stable' },
  { name: 'Hostel B', energyPerCapita: 4.7, efficiency: 70, residents: 330, trend: 'up' },
  { name: 'Hostel C', energyPerCapita: 4.9, efficiency: 68, residents: 340, trend: 'down' },
  { name: 'Hostel A', energyPerCapita: 5.1, efficiency: 65, residents: 350, trend: 'stable' },
  { name: 'Hostel K', energyPerCapita: 5.5, efficiency: 62, residents: 290, trend: 'up' },
  { name: 'Hostel J', energyPerCapita: 5.8, efficiency: 58, residents: 320, trend: 'up' }
];

// Helper to generate realistic fire points around Patiala
const generateFirePoints = () => {
  const points = [];
  const centerLat = 30.3515;
  const centerLng = 76.3605;
  for (let i = 0; i < 25; i++) {
    points.push({
      lat: centerLat + (Math.random() * 0.4 - 0.2),
      lng: centerLng + (Math.random() * 0.4 - 0.2),
      intensity: 0.5 + Math.random() * 0.47
    });
  }
  return points;
};

export const stubbleData = {
  conversionFactor: 1.3,
  costPerTon: 2500,
  co2PerTonBurned: 1.5,
  pm25PerTonBurned: 12,
  biocharPerTon: 0.3,
  tietAnnualConsumption: 15000,
  tietCampusCenter: { lat: 30.3515, lng: 76.3605 },
  radiusData: [
    { radius: 5, biomass: 5000, villages: 3, farmersHelped: 150 },
    { radius: 10, biomass: 15000, villages: 8, farmersHelped: 450 },
    { radius: 15, biomass: 32000, villages: 16, farmersHelped: 1100 },
    { radius: 20, biomass: 55000, villages: 27, farmersHelped: 2000 },
    { radius: 25, biomass: 80000, villages: 39, farmersHelped: 3200 },
    { radius: 30, biomass: 105000, villages: 52, farmersHelped: 4500 },
    { radius: 35, biomass: 125000, villages: 63, farmersHelped: 5400 },
    { radius: 40, biomass: 145000, villages: 70, farmersHelped: 6200 },
    { radius: 45, biomass: 160000, villages: 75, farmersHelped: 6900 },
    { radius: 50, biomass: 175000, villages: 78, farmersHelped: 7500 }
  ],
  firePoints: generateFirePoints()
};

export const aqiLevels = [
  { max: 50, label: 'Good', color: '#00ff9d', emoji: '😊', message: "Perfect for a run on the synthetic track!", canRun: true },
  { max: 100, label: 'Moderate', color: '#fbbf24', emoji: '🙂', message: "Air is acceptable. Outdoor activities are fine.", canRun: true },
  { max: 150, label: 'Unhealthy for Sensitive', color: '#f97316', emoji: '😐', message: "Wear a mask walking from COS to G-Block.", canRun: false },
  { max: 200, label: 'Unhealthy', color: '#ef4444', emoji: '😷', message: "Everyone may begin to experience health effects.", canRun: false },
  { max: 300, label: 'Very Unhealthy', color: '#9333ea', emoji: '🤢', message: "Health alert: Avoid all outdoor exertion.", canRun: false },
  { max: 500, label: 'Hazardous', color: '#7f1d1d', emoji: '☠️', message: "Emergency conditions. Stay indoors!", canRun: false }
];

export const getAqiLevel = (aqi) => {
  return aqiLevels.find(level => aqi <= level.max) || aqiLevels[aqiLevels.length - 1];
};

export const examConstants = {
  sheetsPerExam: 20,
  examsPerSemester: 5,
  totalStudents: 10000,
  treesPerSheet: 1/8333,
  co2PerSheet: 0.005,
  waterPerSheet: 0.01
};

export const pledges = [
  { id: 'bottle', text: 'Carry a reusable water bottle daily.', icon: '🚰', impact: 'Saves 2.5 kg CO2/month' },
  { id: 'shower', text: 'Take 5-minute showers instead of 15.', icon: '⏱️', impact: 'Saves 3000L water/month' },
  { id: 'stairs', text: 'Take stairs instead of the hostel lift.', icon: '🚶', impact: 'Saves 0.5 kWh/day' },
  { id: 'mess', text: 'Eat at the mess over ordering out.', icon: '🍛', impact: 'Saves 1.2 kg CO2/day' },
  { id: 'lights', text: 'Turn off room lights & fans when leaving.', icon: '💡', impact: 'Saves 0.8 kWh/day' },
  { id: 'print', text: 'Use double-sided printing for assignments.', icon: '📄', impact: 'Saves 500 sheets/semester' }
];
