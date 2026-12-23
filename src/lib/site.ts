/**
 * General editable content lives here; special events live in src/data/events.json.
 * Change text here and it updates everywhere it appears on the site.
 */

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://eriebaptist.elijahdesent.com";

/** True until NEXT_PUBLIC_SITE_URL points at the church's real domain.
 *  While true, robots.txt disallows everything so this preview can never
 *  outrank the church's own site. */
export const isDemo = !/(^|\.)eriebaptistchurch\.com$/.test(
  new URL(siteUrl).hostname,
);

export const site = {
  name: "Erie Baptist Church",
  shortName: "Erie Baptist",
  tagline: "A Place Where You Fit!",
  descriptor:
    "An Independent, Fundamental, Soul-Winning, KJV Bible-Believing Church",
  theme: "2027 Theme: New Beginnings",
  values: ["Loving God", "Loving People", "Making Disciples"],
  description:
    "Erie Baptist Church is an independent, KJV Bible-believing Baptist church at 301 South Butler Street in Erie, Kansas. Sunday School 9:30, Morning Worship 10:30, Evening Worship 6:00, Wednesday Bible Study 7:00.",

  street: "301 South Butler St.",
  city: "Erie",
  state: "Kansas",
  stateCode: "KS",
  zip: "66733",
  county: "Neosho County",
  phone: "620-244-2012",
  phoneHref: "+16202442012",
  facebook: "https://www.facebook.com/eriebaptist.church",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=301+S+Butler+St+Erie+KS+66733",
  mapEmbed:
    "https://www.google.com/maps?q=301+S+Butler+St,+Erie,+KS+66733&output=embed",
  latitude: 37.5695,
  longitude: -95.2444,
} as const;

export const services = [
  {
    day: "Sunday",
    items: [
      { name: "Sunday School", time: "9:30 am", note: "Classes for every age" },
      { name: "Morning Worship", time: "10:30 am", note: "Preaching and singing" },
      { name: "Evening Worship", time: "6:00 pm", note: "A second look at the Word" },
    ],
  },
  {
    day: "Wednesday",
    items: [
      { name: "Bible Study & Prayer", time: "7:00 pm", note: "Midweek study for all ages" },
    ],
  },
] as const;

export const leaders = [
  {
    name: "Pastor Andrew Hobelmann",
    role: "Pastor",
    photo: "/photos/pastor-hobelmann.jpg",
    alt: "Pastor Andrew Hobelmann of Erie Baptist Church",
    blurb:
      "Pastor Hobelmann preaches the Word of God plainly, week in and week out, and he and his wife and their five children are part of the everyday life of this church family.",
  },
  {
    name: "Deacon Adam Giger",
    role: "Deacon",
    photo: "/photos/deacon-giger.jpg",
    alt: "Deacon Adam Giger and his family",
    blurb:
      "Bro. Giger and his family serve throughout the ministries of the church.",
  },
  {
    name: "Deacon Rusty Sexton",
    role: "Deacon",
    photo: "/photos/deacon-sexton.jpg",
    alt: "Deacon Rusty Sexton and his wife",
    blurb:
      "Bro. Sexton and his wife have given years of faithful service to this congregation.",
  },
] as const;

/** Their existing "First Visit Questions" page, kept in the church's own words. */
export const visitFaq = [
  {
    q: "What will happen when I visit for the first time?",
    a: "If you are visiting for the first time, we will not embarrass you, have you stand up, or ask you to give in the offering. We know that many people want to check out the church and “be anonymous” for a while — and that’s fine with us. Come in, enjoy the atmosphere, and see if Erie Baptist might not be your future church home.",
  },
  {
    q: "How should I dress?",
    a: "There is no dress code at Erie Baptist Church, for members or guests. Our ministry leaders and many of our church family dress in traditional “Sunday” dress; however, our main goal is that you would feel welcome and comfortable on your visit here at Erie Baptist.",
  },
  {
    q: "Am I expected to participate in the offering?",
    a: "No. We don’t invite you to Erie Baptist Church for your offering. We want our service to be a gift to the Lord and to you. We hope you will find in this place a warm family spirit, truth from God’s Word, and a place where you can grow in God’s grace. Please don’t feel any obligation to participate in the offering as a guest.",
  },
  {
    q: "Do you provide a nursery?",
    a: "Yes. We provide a nursery for ages 0 to 3 where you will be greeted by our friendly nursery staff. Our nursery is located at the back of our sanctuary, so you can stay close to your children.",
  },
  {
    q: "What kind of music should I expect?",
    a: "We love music that honors and glorifies God. You will enjoy the way we worship our Lord through singing at each service. Our songs include both traditional hymns and choruses that honor God in a worshipful way.",
  },
  {
    q: "What are the children’s ministries like?",
    a: "Children are a top priority at Erie Baptist, and because that is true we take every precaution to ensure the safety of each child. We provide a children’s worship service for kids four years old through 6th grade during our services.",
  },
] as const;

export const ministries = [
  {
    title: "Sunday School",
    photo: "/photos/kids-christmas-dinner.jpg",
    alt: "Children gathered along a long table in the fellowship hall with one of the men of the church",
    body:
      "Classes for every age at 9:30 each Sunday morning, including Lighthouse Kids, teens, and adults studying the Scriptures before the morning service.",
  },
  {
    title: "Discipleship",
    photo: "/photos/church-family.jpg",
    alt: "Discipleship graduates holding their certificates at the front of the sanctuary, surrounded by the church family",
    body:
      "Grounded to grow, equipped to serve, sent to share. Our discipleship course walks new and growing believers through the foundations of the Christian life, and finishes with a graduation the whole church celebrates.",
  },
  {
    title: "Children’s Ministry",
    photo: "/photos/children-sunday-morning-wide.jpg",
    alt: "Five small children around a classroom table with crayons and paper on a Sunday morning, all looking up at the camera",
    body:
      "Kids Kingdom meets during the 10:30 am Sunday worship service, and Kids Connect meets Wednesday at 7:00 pm. We also offer Lighthouse Kids during Sunday School at 9:30 am and a nursery for the littlest ones. There is something for the whole family.",
  },
  {
    title: "Youth",
    photo: "/photos/youth-group.jpg",
    alt:
      "The teenagers of Erie Baptist Church gathered around the church van in the parking lot at dusk",
    body:
      "Our teenagers are not waiting until they are grown to follow the Lord. They are in Sunday School at 9:30, in the midweek service on Wednesday, and piled into the van for whatever is next.",
  },
  {
    title: "Ladies’ Fellowship",
    photo: "/photos/ladies-fellowship.jpg",
    alt: "A table set with teapots, china cups and spring flowers for a ladies’ fellowship",
    body:
      "The ladies of the church gather for fellowship, teaching and prayer — and they set a beautiful table while they do it.",
  },
  {
    title: "Seniors",
    photo: "/photos/seniors-lunch-out.jpg",
    alt: "Nine members of Erie Baptist Church around a long table at a restaurant, turning to smile at the camera over their lunch",
    body:
      "Our seniors are the backbone of this church. They meet, they travel, and they keep praying for the generations coming up behind them.",
  },
  {
    title: "Fellowship & Meals",
    photo: "/photos/fellowship-hall-dinner.jpg",
    alt: "The church family eating together at long tables in the fellowship hall, under the basketball hoop and red wall padding",
    body:
      "Banquets, birthday-for-Jesus dinners, Valentine banquets, carry-in meals. Much of the life of a small church happens around a table, and ours is a full one.",
  },
] as const;

export const gallery = [
  { src: "/photos/events/candlelight-service-2026/choir.jpg", alt: "The choir sings Joy to the World in the Christmas-decorated sanctuary during the Candlelight Service." },
  { src: "/photos/events/candlelight-service-2026/children-singing.jpg", alt: "Two children sing into microphones in front of the choir during the Candlelight Service." },
  { src: "/photos/events/candlelight-service-2026/men-singing.jpg", alt: "Men sing from hymnals in front of the Christmas tree and Nativity display." },
  { src: "/photos/events/thanksgiving-potluck-2026/fellowship.jpg", alt: "Church members gather around autumn-decorated tables and share a meal in the fellowship hall at the Thanksgiving potluck." },
  { src: "/photos/baptisms-2026/baptism-one.jpg", alt: "A baptism at Erie Baptist Church in the baptistry beneath the wooden cross." },
  { src: "/photos/baptisms-2026/baptism-two.jpg", alt: "A young believer preparing for baptism beneath the illuminated cross." },
  { src: "/photos/baptisms-2026/baptism-three.jpg", alt: "A believer being baptized by immersion at Erie Baptist Church." },
  { src: "/photos/baptisms-2026/baptism-four.jpg", alt: "A believer preparing to be baptized in the church baptistry." },
  { src: "/photos/new-members-2026/new-members-1.jpg", alt: "New members join Erie Baptist Church and stand with Pastor Andrew.", displayAspect: "aspect-[3/4]" },
  { src: "/photos/new-members-2026/new-members-2.jpg", alt: "Welcoming new members to the Erie Baptist Church family.", displayAspect: "aspect-[3/4]" },
  { src: "/photos/new-members-2026/new-members-3.jpg", alt: "New members pose with Pastor Andrew at the front of the sanctuary.", displayAspect: "aspect-[3/4]" },
  { src: "/photos/new-members-2026/new-members-4.jpg", alt: "Celebrating new members and fellowship at Erie Baptist Church.", displayAspect: "aspect-[710/684]" },
  { src: "/photos/new-members-2026/new-members-5.jpg", alt: "A family joins the church and poses with Pastor Andrew in the sanctuary.", displayAspect: "aspect-[3/4]" },
  { src: "/photos/operation-compassion-2026/box-preparation.jpg", alt: "Operation Compassion: volunteers prepare and organize Christmas shoeboxes." },
  { src: "/photos/operation-compassion-2026/packing-station.jpg", alt: "Operation Compassion: children and adults work together at the shoebox packing stations." },
  { src: "/photos/operation-compassion-2026/volunteers.jpg", alt: "Operation Compassion: young volunteers hold packed Christmas shoeboxes in the fellowship hall." },
  { src: "/photos/operation-compassion-2026/filled-shoebox.jpg", alt: "Operation Compassion: two volunteers smile next to a shoebox filled with gifts." },
  { src: "/photos/events/pumpkin-patch-2026/children-picking-pumpkins.jpg", alt: "Children carrying pumpkins and choosing from rows of pumpkins spread across the lawn." },
  { src: "/photos/events/pumpkin-patch-2026/pumpkin-selection.jpg", alt: "Children search the outdoor pumpkin patch for pumpkins to take home." },
  { src: "/photos/events/pumpkin-patch-2026/setting-out-pumpkins.jpg", alt: "Volunteers set out pumpkins in rows on the church lawn before the event." },
  { src: "/photos/events/pumpkin-patch-2026/fall-fellowship.jpg", alt: "Church members gather outside near the pumpkin patch under a blue October sky." },
  { src: "/photos/events/pumpkin-patch-2026/outdoor-lunch.jpg", alt: "Families eat lunch at outdoor tables beside the pumpkin patch." },
  { src: "/photos/events/pumpkin-patch-2026/lunch-line.jpg", alt: "Church members gather next to the outdoor tables and grill during Pumpkin Patch Sunday." },
  { src: "/photos/events/pumpkin-patch-2026/cookout-grill.jpg", alt: "Volunteers grill food outside for the Pumpkin Patch Sunday lunch." },
  { src: "/photos/events/pumpkin-patch-2026/families-gathering.jpg", alt: "Adults and children gather outside the fellowship building near the lunch tables and pumpkins." },
  { src: "/photos/youth-rally-2026/stage-game.jpg", alt: "Youth Rally: Two young people take part in a game on the platform." },
  { src: "/photos/youth-rally-2026/teamwork-game.jpg", alt: "Youth Rally: A group of girls works together during a team challenge." },
  { src: "/photos/youth-rally-2026/boys-teamwork.jpg", alt: "Youth Rally: A group of boys joins hands as they work through a team game." },
  { src: "/photos/youth-rally-2026/group-game.jpg", alt: "Youth Rally: Friends solve a teamwork challenge together while a leader gives instructions." },
  { src: "/photos/youth-rally-2026/mustache-pair.jpg", alt: "Youth Rally: Two young people smile in their novelty mustaches." },
  { src: "/photos/youth-rally-2026/laughing-friends.jpg", alt: "Youth Rally: Friends share a laugh at the fellowship table." },
  { src: "/photos/youth-rally-2026/costume-fun.jpg", alt: "Youth Rally: A participant poses with orange glasses and a playful costume mustache and beard." },
  { src: "/photos/youth-rally-2026/table-fun.jpg", alt: "Youth Rally: Young people relax around a table with drinks and novelty mustaches." },
  { src: "/photos/youth-rally-2026/snack-break.jpg", alt: "Youth Rally: Friends gather around a table for a snack break." },
  { src: "/photos/youth-rally-2026/lunch-fellowship.jpg", alt: "Youth Rally: Young people enjoy hot dogs and snacks together." },
  { src: "/photos/youth-rally-2026/youth-group-table.jpg", alt: "Youth Rally: A group of young people smiles around a fellowship table." },
  { src: "/photos/children-sunday-morning.jpg", alt: "Five small children around a classroom table with crayons and paper on a Sunday morning, all looking up at the camera" },
  { src: "/photos/fellowship-hall-dinner.jpg", alt: "The church family eating together at long tables in the fellowship hall, under the basketball hoop and red wall padding" },
  { src: "/photos/seniors-lunch-out.jpg", alt: "Nine members of Erie Baptist Church around a long table at a restaurant, turning to smile at the camera over their lunch" },
  { src: "/photos/youth-group.jpg", alt: "The teenagers of Erie Baptist Church gathered around the church van in the parking lot at dusk" },
  { src: "/photos/valentine-banquet.jpg", alt: "Tables set with white linens and red decorations for the church’s Valentine banquet" },
  { src: "/photos/kids-christmas-dinner.jpg", alt: "Children seated along a long table for a Christmas dinner in the fellowship hall" },
  { src: "/photos/ladies-fellowship.jpg", alt: "Teapots, china cups and spring flowers set out for a ladies’ fellowship" },
  { src: "/photos/kids-outdoor-games.jpg", alt: "Children and workers on the church lawn during an outdoor games afternoon" },
  { src: "/photos/birthday-jesus-cake.jpg", alt: "A sheet cake iced with “Happy Birthday Jesus” at a Christmas fellowship" },
  { src: "/photos/church-family.jpg", alt: "The Erie Baptist Church family gathered at the front of the sanctuary for a Discipleship graduation" },
  { src: "/photos/valentine-banquet-2.jpg", alt: "The fellowship hall decorated with red hearts and set for the Valentine banquet" },
] as const;

/** Their missions page, by region. Emails deliberately omitted — published
 *  addresses get harvested; the church office can pass them along. */
export const missions = [
  {
    region: "North America",
    people: [
      { field: "Ontario, Canada", names: "Bob and Cindy Rasmussen" },
      { field: "Toronto, Canada", names: "Brian and Rachel Johnston" },
      { field: "The Choctaw people", names: "Bob and Cala Williams" },
      { field: "Mexico", names: "Danny and Ruby Reaves" },
      { field: "Nebraska", names: "Sal and Marlene Johnson" },
      { field: "South Dakota", names: "Sam and Linda Owen" },
      { field: "Alabama — church planting", names: "Steve Kilpatrick, Independent Baptist Friends of Alabama" },
    ],
  },
  {
    region: "Central America",
    people: [
      { field: "Haiti", names: "Walter Griffith" },
      { field: "Panama", names: "David and Delight Diehl" },
    ],
  },
  {
    region: "South America",
    people: [
      { field: "Colombia", names: "Chestley Howell" },
      { field: "Uruguay", names: "Walter and Peggy Silva" },
    ],
  },
  {
    region: "Europe",
    people: [
      { field: "England", names: "Pete and Laura Dickens" },
      { field: "Hungary", names: "Dan Peters" },
      { field: "Spain", names: "Larry and Brenda Writesel" },
    ],
  },
  {
    region: "Africa",
    people: [
      { field: "East Kenya", names: "David and Katy Smith" },
      { field: "The South Sudanese", names: "Ben and Lindsay Smith" },
      { field: "Zambia", names: "Helen Berman" },
    ],
  },
  {
    region: "Asia & the Pacific",
    people: [
      { field: "Guam", names: "Steven and Sherry Barnes" },
      { field: "The Philippines", names: "Fran and Marvel Aquilinos" },
    ],
  },
] as const;

export const beliefs = [
  {
    heading: "The Scriptures",
    paragraphs: [
      "We believe the Holy Scriptures of the Old and New Testaments to be the Bible, “as it is in truth, the Word of God…” (I Thessalonians 2:13). We believe in verbal, plenary inspiration in the original writings, and God’s preservation of His pure words to every generation (II Timothy 3:16; Psalm 12:6-8). We believe that the Scriptures are inerrant, infallible, and God-breathed.",
      "The Masoretic Text of the Old Testament and the Received Text of the New Testament (Textus Receptus) are those texts of the original languages we accept and use; the King James Version of the Bible is the only English version we accept and use. The Bible is our sole and final authority for faith and practice.",
    ],
  },
  {
    heading: "The Godhead",
    paragraphs: [
      "We believe in one Triune God, eternally existing in three persons — Father, Son, and Holy Spirit — co-eternal in being, co-identical in nature, co-equal in power and glory, and having the same attributes and perfections (Deuteronomy 6:4; II Corinthians 13:14). We believe that God created the entire universe in six literal, twenty-four-hour days (Genesis 1:1-27).",
    ],
  },
  {
    heading: "The Person and Work of Christ",
    paragraphs: [
      "We believe that the Lord Jesus Christ, the eternal Son of God, became man, without ceasing to be God, having been conceived by the Holy Spirit and born of the virgin Mary, in order that He might reveal God and redeem sinful men (John 1:1-2, 14; Luke 1:35; Isaiah 9:6; 7:14; Philippians 2:5-8; Galatians 4:4-5).",
      "We believe that the Lord Jesus Christ accomplished our redemption through His finished work on the cross as a representative, vicarious, substitutionary sacrifice; and that our justification is made sure by His literal, physical resurrection from the dead (Romans 3:24-25; I Peter 2:24; Ephesians 1:7; I Peter 1:3-5).",
      "We believe that the Lord Jesus Christ was raised bodily and that He ascended to Heaven, and is now exalted at the right hand of God, where, as our High Priest, He fulfills the ministry of Representative, Intercessor, and Advocate (Acts 1:9-10; Hebrews 9:24; 7:25; Romans 8:34; I John 2:1-2).",
    ],
  },
  {
    heading: "The Person and Work of the Holy Spirit",
    paragraphs: [
      "We believe that the Holy Spirit is the Person who reproves the world of sin, of righteousness, and of judgment; and that He is the Supernatural Agent in regeneration, indwelling all believers and sealing them unto the day of redemption (John 16:8-11; II Corinthians 3:6; Romans 8:9; Ephesians 1:13-14).",
      "We believe that the sign gifts of the Holy Spirit, such as speaking in tongues and the gift of healing, were temporary. We believe that speaking in tongues was never the common or necessary sign of the baptism or filling of the Holy Spirit, and that ultimate deliverance of the body from sickness or death awaits the consummation of our salvation in the resurrection, though God frequently chooses to answer the prayer of believers for physical healing (II Corinthians 12:12; I Corinthians 13:8; Hebrews 2:3-4; Mark 16:17-20; I Corinthians 1:22; 14:21-22).",
    ],
  },
  {
    heading: "Satan",
    paragraphs: [
      "We believe in the reality of the person of Satan, and that he and the fallen angels wage a spiritual warfare against the plan and purposes of God (John 13:2; Acts 5:3; Ephesians 6:11-12). We believe that Satan is a created angelic being who rebelled and who tempted man to join him in rebellion against God (Isaiah 14:12-17; Ezekiel 28:11-19; Genesis 3:1-5). We believe his power is supernatural, yet limited, and that he cannot act without the permission of God (Job 1:6-12; I John 4:4). Satan’s eternal end is everlasting torment in the Lake of Fire (Revelation 20:10).",
    ],
  },
  {
    heading: "Man",
    paragraphs: [
      "We believe that man was created in the image and likeness of God, but that in Adam’s sin the race fell, inherited a sinful nature, and became alienated from God; and therefore man is totally depraved and, of himself, utterly unable to remedy his lost condition (Genesis 1:26-27; Romans 3:22-23; Ephesians 2:1-3, 12). The sacredness of human personality is evident in that God created man in His own image and is mindful of him, and in that Christ died for man; therefore every individual possesses dignity and is worthy of respect and Christian love (Psalm 8:4-9; Colossians 3:9-11).",
    ],
  },
  {
    heading: "The Way of Salvation",
    paragraphs: [
      "We believe that the clear message of salvation is “repentance toward God and faith toward our Lord Jesus Christ” (Acts 20:21). We believe that salvation is “by grace” plus nothing, minus nothing. We believe that Jesus Christ died for every man, and that each individual chooses to accept or reject the grace of God (Hebrews 2:9; I John 2:2). We believe that men are justified by faith alone and are accounted righteous before God only through the merit of our Lord and Saviour Jesus Christ (Ephesians 2:8-10; John 1:12; I Peter 1:18-19).",
      "We believe that all the redeemed, once saved, are kept by God’s power and are thus secure in Christ forever. We believe that eternal life is the present possession of every believer (John 6:37-40; 10:27-30; Romans 8:1, 38-39; I Corinthians 1:4-8; I Peter 1:4-5; Jude 1-2).",
    ],
  },
  {
    heading: "The Church",
    paragraphs: [
      "We believe that the New Testament church is a local assembly of baptized believers who have voluntarily joined themselves together to carry out the Great Commission. The Lord is doing His work in this world through local churches. The establishment and continuance of local churches is clearly taught and defined in the New Testament Scriptures (Acts 14:27; 20:17, 28-32; I Timothy 3:1-13; Titus 1:5-11).",
      "We believe in the autonomy of the local church, free of any external authority or control. Christ is the only head of the church (Acts 13:1-4; 15:19-31; 20:28; Romans 16:1, 4; I Corinthians 3:9, 16; 5:4-7, 13; I Peter 5:1-4).",
      "We recognize the ordinances of baptism by immersion in water and the Lord’s Supper as a Scriptural means of testimony for local churches in this age (Matthew 28:19-20; Acts 2:41-42; 18:18; I Corinthians 11:23-26).",
    ],
  },
  {
    heading: "Biblical Separation",
    paragraphs: [
      "We believe that all the saved should live in such a manner as not to bring reproach upon their Saviour and Lord; and that separation from all religious apostasy, and all worldly and sinful pleasures, practices and associations, is commanded of God (II Timothy 3:1-5; Romans 12:1-2; 14:13; I John 2:15-17; II John 9-11; II Corinthians 6:14–7:1).",
    ],
  },
  {
    heading: "The Return of Christ",
    paragraphs: [
      "We believe the “Blessed Hope” of our Lord’s return is literal, personal, visible, imminent, premillennial, and pretribulational. Believers will be caught up to be with the Lord prior to the seven years of tribulation, and at the end of the tribulation Christ will return with His saints to establish His thousand-year reign on the earth (I Thessalonians 4:13-18; Titus 2:13; I Thessalonians 1:10; Revelation 3:10; Zechariah 14:4-11; Revelation 19:11-16; 20:1-6; Psalm 89:3-4).",
    ],
  },
  {
    heading: "Our Eternal State",
    paragraphs: [
      "We believe in the bodily resurrection of all men, the saved to eternal life, and the unsaved to judgment and everlasting punishment (Matthew 25:46; John 5:28-29; 11:25-26; Revelation 20:5-6, 12-13).",
      "We believe that the souls of the redeemed are, at death, absent from the body and present with the Lord, where in conscious bliss they await the first resurrection, when spirit, soul, and body are reunited to be glorified forever with the Lord (Luke 23:43; Revelation 20:4-6; II Corinthians 5:8; Philippians 1:23; 3:21; I Thessalonians 4:16-17).",
      "We believe that the souls of unbelievers remain, after death, in conscious misery until the second resurrection, when with soul and body reunited they shall appear at the Great White Throne Judgment, and shall be cast into the Lake of Fire — not to be annihilated, but to suffer everlasting, conscious punishment (Luke 16:19-26; Matthew 25:41-46; II Thessalonians 1:7-9; Jude 6-7; Mark 9:43-48; Revelation 20:11-15).",
    ],
  },
] as const;

export const nav = [
  { href: "/about", label: "About" },
  { href: "/visit", label: "Plan a Visit" },
  { href: "/ministries", label: "Ministries" },
  { href: "/missions", label: "Missions" },
  { href: "/beliefs", label: "What We Believe" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;
