const image = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const defaultSiteContent = {
  brandName: 'Adorn Events', logoImage: '', contactEmail: 'hello@adornevents.com', contactPhone: '', location: 'Dhaka, Bangladesh',
  heroEyebrow: 'CELEBRATE THE WAY YOU FEEL', heroTitle: 'Here for the big days & the little details.',
  heroText: 'Weddings, birthdays and all the beautiful in-between. We dream it up, dress it up and make it feel like you.', heroImage: image('photo-1519741497674-611481863552', 2000),
  introTitle: 'Good days don’t have to be ordinary.', introText: 'Tell us what you’re celebrating. We’ll bring the imagination, the good people and the details that make everyone say, “this feels like us.”', introImage: image('photo-1519225421980-888cbfef3c01', 1100),
  aboutTitle: 'Celebrations with a little more heart.', aboutText: 'We’re a team of joyful planners, creative stylists and detail people. We believe your best day should feel personal, look wonderful and leave you free to enjoy every minute.', aboutImage: image('photo-1523438885200-e635ba2c371e', 1200),
  galleryImages: [image('photo-1511578314322-379afb476865', 900), image('photo-1478146896981-b80fe463b330', 900), image('photo-1511795409834-ef04bbd61622', 900), image('photo-1490750967868-88aa4486c946', 900), image('photo-1519167758481-83f550bb49b3', 900)],
  heroCards: [
    { label: 'Weddings', images: ['photo-1519741497674-611481863552','photo-1519225421980-888cbfef3c01','photo-1511795409834-ef04bbd61622','photo-1519167758481-83f550bb49b3','photo-1511578314322-379afb476865'].map((id)=>image(id,700)) },
    { label: 'The details', images: ['photo-1490750967868-88aa4486c946','photo-1464366400600-7168b8af9bc3','photo-1478146896981-b80fe463b330','photo-1523438885200-e635ba2c371e','photo-1492684223066-81342ee5ff30'].map((id)=>image(id,700)) },
    { label: 'Gatherings', images: ['photo-1511578314322-379afb476865','photo-1511795409834-ef04bbd61622','photo-1464366400600-7168b8af9bc3','photo-1519225421980-888cbfef3c01','photo-1519167758481-83f550bb49b3'].map((id)=>image(id,700)) },
    { label: 'Celebrations', images: ['photo-1478146896981-b80fe463b330','photo-1492684223066-81342ee5ff30','photo-1519741497674-611481863552','photo-1523438885200-e635ba2c371e','photo-1490750967868-88aa4486c946'].map((id)=>image(id,700)) },
    { label: 'A little magic', images: ['photo-1519225421980-888cbfef3c01','photo-1490750967868-88aa4486c946','photo-1511578314322-379afb476865','photo-1511795409834-ef04bbd61622','photo-1464366400600-7168b8af9bc3'].map((id)=>image(id,700)) },
  ],
  teamMembers: [
    ['Team member 01','Lead planner','photo-1534528741775-53994a69daeb'],['Team member 02','Creative director','photo-1500648767791-00dcc994a43e'],['Team member 03','Celebration stylist','photo-1531123897727-8f129e1688ce'],
    ['Team member 04','Event coordinator','photo-1506794778202-cad84cf45f1d'],['Team member 05','Floral designer','photo-1544005313-94ddf0286df2'],['Team member 06','Guest experience','photo-1507003211169-0a1dd7228f2d'],
    ['Team member 07','Production lead','photo-1488426862026-3ee34a7d66df'],['Team member 08','Styling assistant','photo-1507591064344-4c6ce005b128'],['Team member 09','Planning assistant','photo-1534751516642-a1af1ef26a56'],
  ].map(([name,role,photoId])=>({name,role,bio:'Bringing a thoughtful eye and a calm hand to every celebration.',image:image(photoId,700)})),
  services: [
    ['weddings','Weddings','Weddings & ceremonies','Full-service planning from the first moodboard to the final dance.','♡','#DAD4E4','photo-1519741497674-611481863552'],
    ['birthdays','Birthdays','Birthday celebrations','A little extra sparkle for the day that’s all about them.','✿','#DAD4E4','photo-1464366400600-7168b8af9bc3'],
    ['bridal-showers','Bridal showers','Bridal showers & hen dos','Gather your girls for a pretty, personal send-off.','❀','#DAD4E4','photo-1519225421980-888cbfef3c01'],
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

export const vendorCategories = [
  { id: 'Photography', label: 'Photographers', icon: '◉' },
  { id: 'Videography', label: 'Videographers', icon: '▷' },
  { id: 'Catering', label: 'Catering', icon: '♨' },
  { id: 'Cakes & Bakery', label: 'Cakes & bakery', icon: '✿' },
  { id: 'Event Styling & Décor', label: 'Event styling & décor', icon: '⌂' },
  { id: 'Florists', label: 'Florists', icon: '❀' },
  { id: 'Music & Entertainment', label: 'Music & entertainment', icon: '♫' },
  { id: 'Makeup & Beauty', label: 'Makeup & beauty', icon: '✧' },
  { id: 'Venue', label: 'Venues', icon: '⌂' },
]

export const bookingDraftKey = 'adorn-event-booking-draft'
export const selectedVendorsKey = 'adorn-event-selected-vendors'
