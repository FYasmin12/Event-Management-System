const image = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const defaultSiteContent = {
  brandName: 'Adorn Events', logoImage: '', contactEmail: 'hello@adornevents.com', contactPhone: '', location: 'Dhaka, Bangladesh',
  heroEyebrow: 'CELEBRATE THE WAY YOU FEEL', heroTitle: 'Here for the big days & the little details.',
  heroText: 'Weddings, birthdays and all the beautiful in-between. We dream it up, dress it up and make it feel like you.', heroImage: image('photo-1519741497674-611481863552', 2000),
  introTitle: 'Good days don’t have to be ordinary.', introText: 'Tell us what you’re celebrating. We’ll bring the imagination, the good people and the details that make everyone say, “this feels like us.”', introImage: image('photo-1511795409834-ef04bbd61622', 1100),
  aboutTitle: 'Celebrations with a little more heart.', aboutText: 'We’re a team of joyful planners, creative stylists and detail people. We believe your best day should feel personal, look wonderful and leave you free to enjoy every minute.', aboutImage: image('photo-1523438885200-e635ba2c371e', 1200),
  galleryImages: [image('photo-1511578314322-379afb476865', 900), image('photo-1478146896981-b80fe463b330', 900), image('photo-1511795409834-ef04bbd61622', 900), image('photo-1490750967868-88aa4486c946', 900), image('photo-1519167758481-83f550bb49b3', 900)],
  heroCards: [
    { label: 'Weddings', images: ['photo-1519741497674-611481863552','photo-1511795409834-ef04bbd61622','photo-1511795409834-ef04bbd61622','photo-1519167758481-83f550bb49b3','photo-1511578314322-379afb476865'].map((id)=>image(id,700)) },
    { label: 'The details', images: ['photo-1490750967868-88aa4486c946','photo-1464366400600-7168b8af9bc3','photo-1478146896981-b80fe463b330','photo-1523438885200-e635ba2c371e','photo-1492684223066-81342ee5ff30'].map((id)=>image(id,700)) },
    { label: 'Gatherings', images: ['photo-1511578314322-379afb476865','photo-1511795409834-ef04bbd61622','photo-1464366400600-7168b8af9bc3','photo-1511795409834-ef04bbd61622','photo-1519167758481-83f550bb49b3'].map((id)=>image(id,700)) },
    { label: 'Celebrations', images: ['photo-1478146896981-b80fe463b330','photo-1492684223066-81342ee5ff30','photo-1519741497674-611481863552','photo-1523438885200-e635ba2c371e','photo-1490750967868-88aa4486c946'].map((id)=>image(id,700)) },
    { label: 'A little magic', images: ['photo-1511795409834-ef04bbd61622','photo-1490750967868-88aa4486c946','photo-1511578314322-379afb476865','photo-1511795409834-ef04bbd61622','photo-1464366400600-7168b8af9bc3'].map((id)=>image(id,700)) },
  ],
  teamMembers: [
    ['Samira Rahman','Lead planner','photo-1534528741775-53994a69daeb'],['Arif Karim','Creative director','photo-1500648767791-00dcc994a43e'],['Nusrat Jahan','Celebration stylist','photo-1531123897727-8f129e1688ce'],
    ['Farhan Ahmed','Event coordinator','photo-1506794778202-cad84cf45f1d'],['Tania Sultana','Floral designer','photo-1544005313-94ddf0286df2'],['Imran Chowdhury','Guest experience','photo-1507003211169-0a1dd7228f2d'],
    ['Mehnaz Islam','Production lead','photo-1488426862026-3ee34a7d66df'],['Rafi Ahmed','Styling assistant','photo-1507591064344-4c6ce005b128'],['Sadia Noor','Planning assistant','photo-1534751516642-a1af1ef26a56'],
    ['Sharmin Akter','Creative coordinator','photo-1517841905240-472988babdf9'],['Mahin Hossain','Logistics lead','photo-1560250097-0b93528c311a'],['Maliha Zaman','Event assistant','photo-1508214751196-bcfd4ca60f91'],
  ].map(([name,role,photoId])=>({name,role,bio:'Bringing a thoughtful eye and a calm hand to every celebration.',image:image(photoId,700)})),
  services: [
    ['weddings','Weddings','Weddings & ceremonies','Full-service planning from the first moodboard to the final dance.','♡','#DAD4E4','photo-1519741497674-611481863552'],
    ['birthdays','Birthdays','Birthday celebrations','A little extra sparkle for the day that’s all about them.','✿','#DAD4E4','photo-1464366400600-7168b8af9bc3'],
    ['bridal-showers','Bridal showers','Bridal showers & hen dos','Gather your girls for a pretty, personal send-off.','❀','#DAD4E4','photo-1511795409834-ef04bbd61622'],
    ['baby-showers','Baby showers','Baby showers & reveals','A lovely welcome for the tiniest guest of honour.','✦','#DAD4E4','photo-1511795409834-ef04bbd61622'],
    ['engagements','Engagements','Engagement celebrations','Celebrate the yes with a day that feels like the two of you.','◇','#DAD4E4','photo-1523438885200-e635ba2c371e'],
    ['mehndi','Mehndi & Asian events','Mehndi & cultural celebrations','Colour, tradition and all your favourite people together.','✺','#DAD4E4','photo-1478146896981-b80fe463b330'],
    ['corporate','Corporate events','Corporate & brand events','Thoughtful launches, dinners and team gatherings.','▦','#DAD4E4','photo-1511578314322-379afb476865'],
    ['private','Private events','Private parties & gatherings','Make an ordinary day feel like a reason to celebrate.','♧','#DAD4E4','photo-1511795409834-ef04bbd61622'],
    ['proposals','Proposal setups','Proposals & the big question','Set the scene for one very important question.','♡','#DAD4E4','photo-1492684223066-81342ee5ff30'],
    ['floral','Floral & balloon décor','Florals & balloons','A room full of colour, movement and little surprises.','❋','#DAD4E4','photo-1490750967868-88aa4486c946'],
    ['venue','Venue styling','Full venue transformation','Bring your venue to life with a look all your own.','⌂','#DAD4E4','photo-1519167758481-83f550bb49b3'],
    ['bespoke','Bespoke celebrations','Something entirely your own','Have an idea that doesn’t fit a box? We’re all ears.','✧','#DAD4E4','photo-1478146896981-b80fe463b330'],
  ].map(([id,title,subtitle,description,icon,color,imageId])=>({id,title,subtitle,description,icon,color,image:image(imageId,900)})),
}

export const galleryPageImages = [
  image('photo-1519225421980-715cb0215aed', 1000), image('photo-1465495976277-4387d4b0e4a6', 1000),
  image('photo-1519741497674-611481863552', 1000), image('photo-1464366400600-7168b8af9bc3', 1000),
  image('photo-1511795409834-ef04bbd61622', 1000), image('photo-1519167758481-83f550bb49b3', 1000),
  image('photo-1511578314322-379afb476865', 1000), image('photo-1492684223066-81342ee5ff30', 1000),
]

export const vendorCategories = [
  { id: 'Photography', label: 'Photographers', icon: '◉' },
  { id: 'Videography', label: 'Videographers', icon: '▷' },
  { id: 'Catering', label: 'Catering', icon: '♨' },
  { id: 'Cakes & Bakery', label: 'Cakes & bakeries', icon: '✿' },
  { id: 'Event Styling & Décor', label: 'Decorators & event stylists', icon: '⌂' },
  { id: 'Florists', label: 'Florists', icon: '❀' },
  { id: 'Music & Entertainment', label: 'DJs & entertainment', icon: '♫' },
  { id: 'Makeup & Beauty', label: 'Hair & makeup', icon: '✧' },
  { id: 'Venue', label: 'Venues', icon: '⌂' },
  { id: 'Lighting & AV', label: 'Lighting & sound', icon: '◌' },
  { id: 'Rentals & Furniture', label: 'Furniture & rentals', icon: '▤' },
  { id: 'Stationery & Invitations', label: 'Invitations & stationery', icon: '✉' },
  { id: 'Event Planning & Coordination', label: 'Planners & coordinators', icon: '✦' },
  { id: 'Mehndi Artists', label: 'Mehndi artists', icon: '❋' },
  { id: 'Transportation', label: 'Transportation', icon: '↗' },
  { id: 'Event Staffing', label: 'Event staffing', icon: '♧' },
]

const vendorShowcase = [
  ['Photography', [['Golden Hour Studio','Natural, warm photographs for weddings and family celebrations.','photo-1519741497674-611481863552','৳৳'],['Paper Moon Photography','Story-led portraits and candid moments, thoughtfully captured.','photo-1511285560929-80b456fea0bc','৳৳৳']], 'photo'],
  ['Videography', [['Frame & Film','Cinematic highlight films with all the little in-between moments.','photo-1492619375914-88005aa9e8fb','৳৳৳'],['Ever After Films','Documentary-style wedding films made to feel personal.','photo-1516035069371-29a1b244cc32','৳৳']], 'video'],
  ['Catering', [['The Saffron Table','Seasonal menus and generous Bengali hospitality for every gathering.','photo-1555244162-803834f70033','৳৳'],['Olive & Oak Catering','Beautifully presented dinner, dessert and celebration menus.','photo-1555939594-58d7cb561ad1','৳৳']], 'catering'],
  ['Cakes & Bakery', [['Buttercup Bakehouse','Hand-finished celebration cakes, made to match your day.','photo-1578985545062-69928b1d9587','৳৳'],['Crumb & Bloom','Modern wedding cakes and little treats for the dessert table.','photo-1535254973040-607b474cb50d','৳৳']], 'cake'],
  ['Event Styling & Décor', [['Gather & Glow','Thoughtful tablescapes, ceremony arches and room styling.','photo-1519225421980-715cb0215aed','৳৳৳'],['The Velvet Arch','Romantic, layered décor shaped around your favourite details.','photo-1464366400600-7168b8af9bc3','৳৳']], 'decor'],
  ['Florists', [['Petal & Stem','Seasonal flowers and personal bouquets with a garden feel.','photo-1490750967868-88aa4486c946','৳৳'],['Wildflower Atelier','Ceremony flowers, centrepieces and joyful floral moments.','photo-1525310072745-f49212b5ac6d','৳৳']], 'floral'],
  ['Music & Entertainment', [['The Celebration Set','Live musicians and DJs who know how to read a room.','photo-1501386761578-eac5c94b800a','৳৳'],['City Lights DJs','A tailored soundtrack and a lively dance floor, all night.','photo-1470229722913-7c0e2dbbafd3','৳৳']], 'music'],
  ['Makeup & Beauty', [['Blush Atelier','Soft, camera-ready makeup for the wedding party.','photo-1487412720507-e7ab37603c6f','৳৳'],['Soft Glow Beauty','Natural makeup and calm, on-location bridal prep.','photo-1522335789203-aabd1fc54bc9','৳৳']], 'beauty'],
  ['Venue', [['Garden House Dhaka','A leafy setting for intimate ceremonies and joyful receptions.','photo-1519167758481-83f550bb49b3','৳৳৳'],['The Willow Hall','A flexible, light-filled space for family celebrations.','photo-1510076857177-7470076d4098','৳৳']], 'venue'],
  ['Lighting & AV', [['Amber Lights Co.','Warm lighting, clear sound and a little stage magic.','photo-1506157786151-b8491531f063','৳৳'],['Sound & Scene','Reliable audio, lighting and AV for parties and corporate events.','photo-1501386761578-eac5c94b800a','৳৳']], 'av'],
  ['Rentals & Furniture', [['Gathered Rentals','Tables, chairs and useful little details for your venue.','photo-1511795409834-ef04bbd61622','৳৳'],['House of Linen','Beautiful linens, dinnerware and tabletop rentals.','photo-1519225421980-715cb0215aed','৳৳']], 'rental'],
  ['Stationery & Invitations', [['Little Letter Studio','Personal invitations, menus and place cards with lovely details.','photo-1517841905240-472988babdf9','৳৳'],['Paper & Petal','Modern printed pieces designed around your celebration.','photo-1455390582262-044cdead277a','৳৳']], 'paper'],
  ['Event Planning & Coordination', [['Daylight Planners','A steady planning hand from the first idea through event day.','photo-1527529482837-4698179dc6ce','৳৳৳'],['The Good Day Co.','Timelines, trusted suppliers and calm on-the-day coordination.','photo-1511578314322-379afb476865','৳৳']], 'planning'],
  ['Mehndi Artists', [['Henna by Nabila','Intricate mehndi designs with a personal, modern touch.','photo-1522335789203-aabd1fc54bc9','৳৳'],['Mehndi Muse','Bridal and guest henna for intimate and large celebrations.','photo-1519741497674-611481863552','৳৳']], 'henna'],
  ['Transportation', [['Classic Ride Dhaka','Classic cars and comfortable guest transport for event days.','photo-1533473359331-0135ef1b58bf','৳৳'],['City Grace Cars','Dependable pickups and elegant rides for your wedding party.','photo-1503376780353-7e6692767b70','৳৳']], 'transport'],
  ['Event Staffing', [['Good Host Collective','Warm, professional hosts to welcome and guide your guests.','photo-1521737711867-e3b97375f902','৳৳'],['Gather Crew','Friendly event-day support for setup, service and guest care.','photo-1511632765486-a01980e01a18','৳৳']], 'staff'],
]

export const sampleVendors = vendorShowcase.flatMap(([category, profiles, prefix], categoryIndex) => profiles.map(([name, description, photoId, price], index) => ({
  _id: `showcase-${prefix}-${index + 1}`,
  name,
  category,
  description,
  image: image(photoId, 900),
  location: 'Dhaka, Bangladesh',
  price,
  active: true,
  featured: index === 0,
  order: categoryIndex * 2 + index,
})))

export const bookingDraftKey = 'adorn-event-booking-draft'
export const selectedVendorsKey = 'adorn-event-selected-vendors'
