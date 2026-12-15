export type TourStyle = 'Private Safari' | 'Luxury Lodge' | 'Budget Camping'

export type Tour = {
  id: string
  name: string
  kicker: string
  style: TourStyle
  days: number
  priceFrom: number
  image: string
  parks: string[]
  summary: string
  highlights: string[]
  itinerary: { day: string; title: string; detail: string }[]
  includes: string[]
}

export const tours: Tour[] = [
  {
    id: 'great-migration-serengeti',
    name: 'Great Migration Serengeti',
    kicker: 'Signature Expedition',
    style: 'Private Safari',
    days: 7,
    priceFrom: 3619,
    image: 'serengeti.jpg',
    parks: ['Tarangire', 'Central Serengeti', 'Northern Serengeti', 'Ngorongoro'],
    summary:
      'Follow two million wildebeest across the Serengeti with a private guide who tracks the herds every week of the year — then finish on the floor of the Ngorongoro Crater.',
    highlights: [
      'Mara River crossings (July – October) or calving season in Ndutu (January – March)',
      'Unlimited game drives — no shared vehicles, no fixed schedules',
      'Two nights in a mobile tented camp that moves with the herds',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Arusha → Tarangire', detail: 'Pick-up at your Arusha hotel at 7:30. Afternoon among baobabs and the largest elephant herds in the north.' },
      { day: 'Day 2', title: 'Into the Serengeti', detail: 'Over the Ngorongoro highlands, past Olduvai Gorge and onto the endless plains. Game drive en route to camp.' },
      { day: 'Day 3–4', title: 'Central Serengeti', detail: 'Seronera valley — the best big-cat country in Africa. Dawn drives for lion, leopard and cheetah.' },
      { day: 'Day 5', title: 'Following the herds', detail: 'Your guide positions you where the migration is that week — Mara River in the dry season, Ndutu in calving season.' },
      { day: 'Day 6', title: 'Ngorongoro rim', detail: 'Drive back east with a sunset on the crater rim, 600 metres above the caldera floor.' },
      { day: 'Day 7', title: 'Crater floor → Arusha', detail: 'Descend at first light for black rhino, then return to Arusha or Kilimanjaro Airport by 18:00.' },
    ],
    includes: ['Private 4x4 Land Cruiser & guide', 'All park fees', 'Full-board accommodation', 'Bottled water & binoculars', 'Airport transfers'],
  },
  {
    id: 'ngorongoro-tarangire-express',
    name: 'Ngorongoro & Tarangire Express',
    kicker: 'Short on time',
    style: 'Private Safari',
    days: 4,
    priceFrom: 1914,
    image: 'ngorongoro.jpg',
    parks: ['Tarangire', 'Lake Manyara', 'Ngorongoro'],
    summary:
      'Three of the northern circuit’s greatest hits in four days — elephants, tree-climbing lions and the Big Five inside one ancient volcano.',
    highlights: ['Big Five possible in a single crater day', 'Lake Manyara flamingos', 'Perfect before Zanzibar or after Kilimanjaro'],
    itinerary: [
      { day: 'Day 1', title: 'Tarangire', detail: 'Elephants, baobabs and the Tarangire river.' },
      { day: 'Day 2', title: 'Lake Manyara', detail: 'Ground-water forest, flamingos and tree-climbing lions.' },
      { day: 'Day 3', title: 'Ngorongoro Crater', detail: 'A full day on the crater floor with picnic lunch by the hippo pool.' },
      { day: 'Day 4', title: 'Karatu → Arusha', detail: 'Coffee farm walk in Karatu, back in Arusha by early afternoon.' },
    ],
    includes: ['Private 4x4 Land Cruiser & guide', 'All park & crater fees', 'Mid-range lodges', 'Packed lunches'],
  },
  {
    id: 'northern-circuit-luxury',
    name: 'Northern Circuit in Luxury',
    kicker: 'Lodges & sundowners',
    style: 'Luxury Lodge',
    days: 9,
    priceFrom: 7128,
    image: 'lodge.jpg',
    parks: ['Arusha NP', 'Tarangire', 'Ngorongoro', 'Serengeti'],
    summary:
      'Canvas suites with private decks, bush dinners under the stars and a fly-out from the Serengeti. Slow, generous days in the most beautiful lodges of northern Tanzania.',
    highlights: ['Hand-picked 5-star lodges & tented camps', 'Optional hot-air balloon over the Serengeti', 'Charter flight back to Arusha'],
    itinerary: [
      { day: 'Day 1', title: 'Arrive Arusha', detail: 'Coffee-estate lodge at the foot of Mount Meru.' },
      { day: 'Day 2–3', title: 'Tarangire', detail: 'Treehouse suites and walking safaris with an armed ranger.' },
      { day: 'Day 4–5', title: 'Ngorongoro', detail: 'Crater-rim lodge with butler service and a full crater day.' },
      { day: 'Day 6–8', title: 'Serengeti', detail: 'Luxury tented camp positioned for the season. Balloon safari at dawn.' },
      { day: 'Day 9', title: 'Fly to Arusha', detail: 'Scenic light-aircraft flight over the Rift Valley.' },
    ],
    includes: ['Private guide & Land Cruiser', '5-star lodges, all-inclusive', 'Domestic flight', 'Park fees & concession fees'],
  },
  {
    id: 'serengeti-budget-camping',
    name: 'Serengeti Budget Camping',
    kicker: 'Wild & honest',
    style: 'Budget Camping',
    days: 5,
    priceFrom: 1298,
    image: 'tarangire.jpg',
    parks: ['Tarangire', 'Serengeti', 'Ngorongoro'],
    summary:
      'Sleep inside the parks in public campsites, hear lions at night and eat our cook’s fresh camp meals. The same Land Cruisers and guides — simpler beds.',
    highlights: ['Camping inside Serengeti & on the crater rim', 'Private camp cook travels with you', 'All camping gear included'],
    itinerary: [
      { day: 'Day 1', title: 'Tarangire', detail: 'Game drive and first night in a campsite outside the park.' },
      { day: 'Day 2–3', title: 'Serengeti', detail: 'Two nights camping at Seronera, in the heart of predator country.' },
      { day: 'Day 4', title: 'Ngorongoro rim', detail: 'Simba campsite on the crater rim, 2,300 metres up — bring a jumper.' },
      { day: 'Day 5', title: 'Crater → Arusha', detail: 'Half day on the crater floor, home by evening.' },
    ],
    includes: ['4x4 Land Cruiser & guide', 'Camp cook & all meals', 'Tents, mattresses & sleeping bags', 'Park & campsite fees'],
  },
]

export type ClimbRoute = {
  id: string
  name: string
  days: number
  success: number
  difficulty: 1 | 2 | 3 | 4 | 5
  scenery: 1 | 2 | 3 | 4 | 5
  priceFrom: number
  note: string
  // Elevation profile (metres) per overnight stop, ending at Uhuru Peak & descent
  profile: number[]
}

export const climbRoutes: ClimbRoute[] = [
  {
    id: 'machame',
    name: 'Machame “Whiskey”',
    days: 7,
    success: 91.6,
    difficulty: 4,
    scenery: 5,
    priceFrom: 2624,
    note: 'Our most-booked route. Climb high, sleep low — great acclimatisation and the Barranco Wall scramble.',
    profile: [1800, 2835, 3750, 3960, 4600, 5895, 3100, 1640],
  },
  {
    id: 'lemosho',
    name: 'Lemosho',
    days: 8,
    success: 95.2,
    difficulty: 3,
    scenery: 5,
    priceFrom: 3179,
    note: 'Quiet western approach through rainforest and the Shira Plateau. Highest summit success we record.',
    profile: [2100, 2780, 3500, 3840, 3960, 4040, 4600, 5895, 3100],
  },
  {
    id: 'marangu',
    name: 'Marangu “Coca-Cola”',
    days: 6,
    success: 78.4,
    difficulty: 3,
    scenery: 3,
    priceFrom: 2156,
    note: 'The only route with hut accommodation. Gentler gradient, but fewer days to acclimatise.',
    profile: [1840, 2720, 3720, 3720, 4700, 5895, 2720, 1840],
  },
  {
    id: 'rongai',
    name: 'Rongai',
    days: 7,
    success: 88.9,
    difficulty: 3,
    scenery: 4,
    priceFrom: 2684,
    note: 'Approaches from the dry northern side near Kenya — the best choice in rainy months.',
    profile: [1950, 2600, 3450, 3600, 4330, 4720, 5895, 3720, 1840],
  },
]

export const dayTrips = [
  { name: 'Arusha National Park', time: 'Full day', price: 270, image: 'arusha.jpg', blurb: 'Giraffe and buffalo under Mount Meru, canoeing on Momella Lakes and a walking safari with a ranger.' },
  { name: 'Materuni Waterfalls & Coffee Tour', time: '8 hours', price: 153, image: 'daytrip.jpg', blurb: 'Hike to an 80-metre waterfall on Kilimanjaro’s slopes, then roast and grind coffee with a Chagga family.' },
  { name: 'Tarangire Day Safari', time: '10 hours', price: 341, image: 'tarangire.jpg', blurb: 'Two hours from Arusha to the elephant kingdom. Picnic lunch under a baobab.' },
  { name: 'Ngorongoro Crater Day', time: '12 hours', price: 501, image: 'ngorongoro.jpg', blurb: 'The world’s largest intact caldera in one unforgettable, early-start day.' },
  { name: 'Maasai Market & Arusha Town', time: 'Half day', price: 75, image: 'market.jpg', blurb: 'Beadwork, kanga fabric and Tanzanite with a local who knows the fair prices.' },
]

export const zanzibarPackages = [
  { name: 'Stone Town & Nungwi', nights: 5, price: 1260, points: ['Spice farm & Stone Town walk', 'Beachfront hotel in Nungwi', 'Sunset dhow cruise'] },
  { name: 'Safari + Zanzibar Combo', nights: 10, price: 4708, points: ['4-day private Serengeti & crater safari', 'Flight Arusha → Zanzibar included', '5 nights on Kendwa beach'] },
  { name: 'Kilimanjaro, then the Beach', nights: 12, price: 5121, points: ['7-day Machame climb', 'Recovery night in Arusha', '4 nights at Paje, kite-surf optional'] },
]

export const fleetFeatures = [
  { title: 'Pop-up roof', detail: 'Full-length canvas roof for standing, photographing and 360° views.', x: 58, y: 22 },
  { title: 'Guaranteed window seat', detail: 'Maximum six guests per vehicle, so everyone gets a window.', x: 82, y: 48 },
  { title: 'Charging at every seat', detail: '220V & USB sockets for cameras, phones and drones.', x: 48, y: 52 },
  { title: 'Fridge & cold drinks', detail: 'Onboard cool box with water and sodas all day.', x: 72, y: 62 },
  { title: 'Snorkel & diff-lock', detail: 'Land Cruiser 79s built for black-cotton mud in the wet season.', x: 36, y: 40 },
  { title: 'Wi-Fi & radio', detail: 'In-car Wi-Fi and a radio network linking every Jerry Africa guide.', x: 18, y: 70 },
]

export const testimonials = [
  { quote: 'Our guide Baraka found us a leopard with cubs on day two and a river crossing on day five. We never once saw another car from our company in the way — it truly felt private.', name: 'Ingrid & Tomas H.', from: 'Gothenburg, Sweden', trip: '7-day Migration Safari' },
  { quote: 'I summited Uhuru Peak at 6:12am on Lemosho. The crew carried a toilet tent, sang us up the Barranco Wall and checked my oxygen twice a day. Total professionals.', name: 'Priya Raman', from: 'Leicester, UK', trip: '8-day Lemosho Climb' },
  { quote: 'Booked on WhatsApp on a Tuesday, on the crater floor by Friday. Jerry Africa handled every transfer, even our flight to Zanzibar.', name: 'Marcus Oyelaran', from: 'Atlanta, USA', trip: 'Safari + Zanzibar Combo' },
]

export type Post = {
  slug: string
  title: string
  excerpt: string
  image: string
  date: string
  readMins: number
  tag: string
  body: string[]
}

export const posts: Post[] = [
  {
    slug: 'when-to-see-the-great-migration',
    title: 'When to see the Great Migration — a month-by-month guide from Arusha',
    excerpt: 'The herds never stop moving. Here is where our guides find them, every month of the year.',
    image: 'serengeti.jpg',
    date: '2026-11-18',
    readMins: 7,
    tag: 'Safari planning',
    body: [
      'The Great Migration is not an event, it is a loop. Around 1.5 million wildebeest and 300,000 zebra circle the Serengeti–Mara ecosystem following the rain and fresh grass, and the question is never “if” but “where”.',
      'January to March is calving season in the southern Serengeti around Ndutu. Roughly 8,000 calves are born each day at the peak, which brings lion, cheetah and hyena in extraordinary numbers. It is our favourite time for photographers.',
      'April and May are the long rains. The herds move north-west, prices fall, and the plains turn a shocking green. Some camps close, but those that stay open are wonderfully quiet.',
      'June and July bring the Grumeti River crossings in the Western Corridor, and from late July to October the famous Mara River crossings in the far north. This is peak season — book four to six months ahead.',
      'November and December the herds stream south again with the short rains. It is an underrated time: fewer vehicles, dramatic skies, and herds on the move almost every day.',
      'Whatever the month, our guides share sightings on a private radio network every morning, so your vehicle goes where the action is that week — not where it was in a brochure.',
    ],
  },
  {
    slug: 'choosing-your-kilimanjaro-route',
    title: 'Machame, Lemosho or Marangu? Choosing your Kilimanjaro route',
    excerpt: 'Summit success is mostly about days on the mountain. Our head guide explains the trade-offs.',
    image: 'kilimanjaro.jpg',
    date: '2026-10-02',
    readMins: 6,
    tag: 'Kilimanjaro',
    body: [
      'Every year we take climbers up all seven of Kilimanjaro’s routes, and the single biggest predictor of reaching Uhuru Peak is simple: more days means better acclimatisation.',
      'Lemosho (8 days) is our recommendation for most first-time climbers. It starts in the quiet west, crosses the Shira Plateau and joins the southern circuit with plenty of “climb high, sleep low” days.',
      'Machame (7 days) is the most popular route for good reason — spectacular scenery and the fun Barranco Wall scramble. It is busier, so we time our departures to avoid the crowds at camp.',
      'Marangu is the only route with huts instead of tents. It is often called the easy route, but the short itinerary leaves little time to adapt, and its success rate shows it.',
      'Whichever you choose, every Jerry Africa climb has WFR-certified guides, pulse oximeter checks twice daily, emergency oxygen and a private toilet tent.',
    ],
  },
  {
    slug: 'a-local-guide-to-arusha',
    title: 'Two days in Arusha: coffee, markets and the shadow of Mount Meru',
    excerpt: 'Most travellers rush through Arusha. Here is why our hometown deserves a slow morning or two.',
    image: 'arusha.jpg',
    date: '2026-08-21',
    readMins: 5,
    tag: 'About Arusha',
    body: [
      'Arusha sits at 1,400 metres beneath the 4,566-metre cone of Mount Meru, which means warm days, cool nights and some of the best coffee you will ever drink.',
      'Start at the Central Market before 9am for mangoes, passion fruit and the noise of a real East African morning. Then wander to the Maasai Market for beadwork and kanga fabrics — we are happy to send a friend along who knows the fair price.',
      'In the afternoon, drive 40 minutes to a coffee farm on Meru’s slopes, pick, roast and grind your own cup, and walk to a waterfall through banana groves.',
      'Day two belongs to Arusha National Park: giraffes under Meru, canoeing on the Momella Lakes and black-and-white colobus monkeys in the forest. It is the most underrated park in the north.',
      'Arusha is also where every northern circuit safari begins — you are two hours from Tarangire, three from Ngorongoro and an hour from Kilimanjaro Airport. It is why we are based here, and why we call it home.',
    ],
  },
]

export const formatUSD = (n: number) => `$${n.toLocaleString('en-US')}`
