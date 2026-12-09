/*
 * data/tours.js - private day tours build-suburbs.js writes at the site root
 * (2 Nov 2026; second tour and per-tour wording 29 Nov 2026).
 *
 * A tour is the car and chauffeur for the whole day. Its price is not stored:
 * it is the hourly-hire rate (HOURLY in build-suburbs.js) x the tour's hours,
 * less 10%. Approved by Aman, 2 Nov 2026, for the zoo tour: 10 hours from
 * Brisbane, 11 hours from the Gold Coast without the botanic gardens, entry
 * tickets extra, booked by enquiry so the office confirms the date first.
 *
 * Legs are measured road distance and time (Google route matrix,
 * TRAFFIC_UNAWARE, on the tour's date below); stay is the planned time at each
 * stop, in minutes. The page works the timetable out from these, and the build
 * fails if a day runs past the hours it is priced at.
 *
 * words  - the phrases that differ from tour to tour (what is not included,
 *          the enquiry subject, the links under the page).
 * near   - suburb pages that show a card for the tour.
 * regions- region pages that show a card for the tour.
 * guides - articles to link from the page, when they exist in /blog/.
 * A stop with ticket: true has something to pay there (words.stopExtra).
 * A question may carry a link: [question, answer, [href, link text]].
 */
module.exports = [
  {
    slug: 'glass-house-mountains-australia-zoo-day-tour',
    lastmod: '2026-12-04',
    name: 'Glass House Mountains, Australia Zoo and Maleny',
    title: 'Glass House Mountains, Australia Zoo & Maleny Day Tour',
    h1: 'Glass House Mountains, Australia Zoo and Maleny private day tour',
    lead: 'A private car and chauffeur for the day: the Glass House Mountains lookout, Australia Zoo, the rainforest at Mary Cairncross and the hinterland town of Maleny, from your hotel in Brisbane or on the Gold Coast. One price per vehicle; entry tickets are extra.',
    words: {
      metaLead: 'Private day tour: Glass House Mountains, Australia Zoo and Maleny.',
      metaExtra: 'Entry tickets extra.',
      stopExtra: 'Entry ticket extra.',
      fact: ['Entry tickets', 'Extra', 'Bought direct'],
      flex: 'stay longer at the zoo',
      costExtra: 'Entry tickets are extra.',
      priceExtra: 'entry tickets extra',
      occasion: 'Day tour: Glass House, Australia Zoo & Maleny',
      notes: "children's ages, a stop to add or skip",
      related: [['/australia-zoo-transfers.html', 'Australia Zoo transfers']],
    },
    /* The tour leaves from Brisbane or the Gold Coast hotel strip. */
    near: ['Brisbane CBD', 'South Brisbane', 'Fortitude Valley', 'Spring Hill', 'Surfers Paradise', 'Broadbeach', 'Main Beach', 'Southport', 'Beerwah'],
    regions: ['sunshine-coast-airport-transfers'],
    stops: {
      lookout: { name: 'Glass House Mountains Lookout', where: 'Beerburrum', text: 'The view across the volcanic peaks of the Glass House Mountains, a short stop on the way in.' },
      zoo: { name: 'Australia Zoo', where: 'Beerwah', text: 'The main event. Your chauffeur waits while you spend the middle of the day at the zoo.', ticket: true },
      mc: { name: 'Mary Cairncross Scenic Reserve', where: 'Maleny', text: 'Subtropical rainforest walks and the classic view back across the Glass House Mountains.' },
      gardens: { name: 'Maleny Botanic Gardens & Bird World', where: 'Maleny', text: 'Landscaped gardens and aviaries on the edge of the range.', ticket: true },
      town: { name: 'Maleny town', where: 'Maleny', text: 'Coffee, cafes and the main street before the drive home.' },
    },
    starts: [
      { key: 'brisbane', label: 'From Brisbane', place: 'a Brisbane hotel or Brisbane Airport', hours: 10, start: '08:00',
        legs: [['lookout', 84.2, 68, 20], ['zoo', 16.3, 19, 240], ['mc', 13.9, 15, 45], ['gardens', 5.6, 9, 60], ['town', 3.9, 7, 25]],
        home: ['in Brisbane', 103.9, 88] },
      { key: 'gold-coast', label: 'From the Gold Coast', place: 'your Gold Coast hotel', hours: 11, start: '07:00',
        legs: [['lookout', 152.1, 111, 20], ['zoo', 16.3, 19, 240], ['mc', 13.9, 15, 45], ['town', 7.2, 10, 45]],
        home: ['on the Gold Coast', 170.5, 129],
        note: 'From the Gold Coast the drive is about two hours each way, so this version leaves out the botanic gardens to keep the day to eleven hours.' },
    ],
    included: [
      'A private vehicle and chauffeur for the whole day — nobody else on board',
      'Pick-up and drop-off at your hotel or apartment',
      'Fuel, tolls and GST',
      'Your own pace: stay longer at the zoo, skip a stop or swap the order on the day',
    ],
    extra: [
      'Entry tickets — Australia Zoo and Maleny Botanic Gardens & Bird World charge admission; buy them direct',
      'Meals and drinks',
      'Child seats, $15 each, fitted before pick-up',
    ],
    faq: [
      ['Are entry tickets included?', 'No. The price is the car and chauffeur for the day. Buy Australia Zoo and Maleny Botanic Gardens tickets direct, and check their websites for the day’s opening hours.'],
      ['Can we change the itinerary?', 'Yes, it is a private tour. Stay longer at the zoo, skip a stop or add a lunch in Maleny — tell us when you enquire and we will plan the day around it within the hours you book.'],
      ['How do we book?', 'Send the enquiry below with your date, group size and pick-up. We check the date and a vehicle are free and confirm with a written price, usually within the hour. Nothing is charged until then.'],
      ['We only want the zoo, not the whole day.', 'Then a return transfer is cheaper: the car drops you at the zoo and comes back at the time you choose.', ['/australia-zoo-transfers.html', 'Australia Zoo transfers']],
      ['Is it suitable for young children?', 'Yes. Child seats are $15 each and fitted before we arrive, and a People Mover or Luxury Minivan takes a pram in the back.'],
    ],
  },
  {
    /* 29 Nov 2026. Seven hours from the Gold Coast and eight from Brisbane, so
       the tour is never cheaper than the same car booked by the hour for the
       six hours the website sells. Legs measured 29 Nov 2026 from Surfers
       Paradise and the Brisbane CBD. No tasting fees or opening hours on the
       page: they are the venues' to change. */
    slug: 'tamborine-mountain-winery-tours',
    lastmod: '2026-12-09',
    name: 'Tamborine Mountain wineries',
    title: 'Tamborine Mountain Winery Tours | Private Car & Chauffeur',
    h1: 'Tamborine Mountain winery tour by private car and chauffeur',
    lead: 'A private car and chauffeur for the day on Tamborine Mountain: three cellar doors, lunch at Gallery Walk and the drive home, from your hotel on the Gold Coast or in Brisbane. One price per vehicle and nobody in the group has to drive; tastings and lunch are paid at each venue.',
    words: {
      metaLead: 'Private Tamborine Mountain winery tour: three cellar doors and lunch.',
      metaExtra: 'Tastings and lunch extra.',
      stopExtra: 'Tasting paid at the cellar door.',
      fact: ['Tastings & lunch', 'Extra', 'Paid direct'],
      flex: 'swap in a cellar door you prefer',
      costExtra: 'Tastings and lunch are extra.',
      priceExtra: 'tastings and lunch extra',
      occasion: 'Day tour: Tamborine Mountain wineries',
      notes: 'tasting times you have booked, a cellar door to add or swap',
      related: [['/mercedes-sprinter-hire.html', 'Mercedes Sprinter hire'], ['/luxury-minibus-hire.html', 'Luxury minibus hire'], ['/christmas-party-transport-gold-coast.html', 'Christmas party transport']],
    },
    near: ['Surfers Paradise', 'Broadbeach', 'Main Beach', 'Southport', 'Brisbane CBD'],
    guides: ['planning-winery-tour-stops-for-a-group', 'what-happens-during-a-winery-tour', 'winery-tour-with-lunch-options', 'questions-to-ask-on-a-winery-tour', 'party-bus-vs-minibus-winery-tour-transport', 'christmas-parties-tamborine-winery-tours-transfers-guide'],
    stops: {
      witches: { name: 'Witches Falls Winery', where: 'North Tamborine', text: 'The first tasting of the day, at the cellar door on Main Western Road.', ticket: true },
      mason: { name: 'Mason Wines', where: 'North Tamborine', text: 'A second cellar door, two minutes away on Hartley Road.', ticket: true },
      gallery: { name: 'Gallery Walk', where: 'Eagle Heights', text: 'Lunch wherever you choose along Long Road, then the galleries and shops, with Tamborine Mountain Distillery at the entrance to the street.' },
      cedar: { name: 'Cedar Creek Estate', where: 'North Tamborine', text: 'The last tasting, at the vineyard and winery on Hartley Road, before the drive home.', ticket: true },
    },
    starts: [
      { key: 'gold-coast', label: 'From the Gold Coast', place: 'your Gold Coast hotel or apartment', hours: 7, start: '09:30',
        legs: [['witches', 39.0, 47, 60], ['mason', 0.8, 2, 55], ['gallery', 2.2, 3, 110], ['cedar', 1.6, 3, 60]],
        home: ['on the Gold Coast', 40.4, 49],
        note: 'Measured from Surfers Paradise. The seven hours leave about half an hour spare for a pick-up further along the coast or a longer lunch.' },
      { key: 'brisbane', label: 'From Brisbane', place: 'a Brisbane hotel or your home', hours: 8, start: '09:00',
        legs: [['witches', 73.2, 66, 60], ['mason', 0.8, 2, 55], ['gallery', 2.2, 3, 110], ['cedar', 1.6, 3, 60]],
        home: ['in Brisbane', 74.8, 67],
        note: 'Measured from the Brisbane CBD. The drive is a little over an hour each way, which is why this version is priced at eight hours.' },
    ],
    included: [
      'A private vehicle and chauffeur for the whole day — nobody else on board, and nobody in your group has to drive',
      'Pick-up and drop-off at your hotel, apartment or home',
      'Fuel, tolls and GST',
      'Your own pace: swap in a cellar door you prefer, stay longer over lunch or change the order on the day',
    ],
    extra: [
      'Tastings — booked and paid for direct with each cellar door',
      'Lunch and drinks',
      'Child seats, $15 each, fitted before pick-up',
    ],
    faq: [
      ['Are the tastings and lunch included?', 'No. The price is the car and chauffeur for the day. Tastings and lunch are paid direct at each venue, so you pay only for what your group has.'],
      ['Do we need to book the cellar doors?', 'For a group, yes. Cellar doors on the mountain ask groups of about six or more to book their tasting ahead, and a booking is sensible for anyone at a weekend. Book direct with each one, tell us the times, and we plan the pick-up and the drives around them.'],
      ['Can we choose different wineries?', 'Yes, it is a private tour. Swap any stop for another cellar door, a brewery or the distillery, or add a lookout on the way up — tell us when you enquire and we will plan the day within the hours you book.'],
      ['How many people can come?', 'One vehicle takes up to 14. A sedan seats three, an SUV four, a People Mover or a Luxury Minivan six, and the Sprinters 10 or 14. The price is per vehicle, so it is the same whether every seat is taken or not. Bigger groups travel in the 18-seat Sprinter or the coach, quoted per job.'],
      ['How do we book?', 'Send the enquiry below with your date, group size and pick-up. We check the date and a vehicle are free and confirm with a written price, usually within the hour. Nothing is charged until then.'],
      ['We only need a lift up the mountain and back, not the whole day.', 'Then a transfer each way is cheaper: the car takes you up and comes back at the time you choose.', ['/point-to-point-transfers.html', 'Point-to-point transfers']],
    ],
  },
];
