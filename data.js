// All site content lives here. Edit this file, save, refresh. No build step.
// Facts come from the venues' own emails, PDFs, and official websites.
// Privacy: never put venue staff phone numbers or emails in this file (the site is public).

window.SITE = {
  updated: "Mon Nov 30, 2026",
  couple: "Bryan & Cristal",
  date: { main: "Saturdays in Sept, Oct 2, or Nov 6, 2027", backup: "Sept 4, 11, 18, 25; Oct 2; Nov 6", guests: "about 100" },

  whereWeAre: [
    "The plan is a fun party for about 100, not a fancy plated dinner, with an 8-hour rental and our own food and drinks when we can.",
    "Original Saturdays Nov 13 and 20, 2027 are taken at several venues. Dates now in play: Sept 4, 11, 18 or 25, Oct 2, or Nov 6, 2027 (not Thanksgiving weekend).",
    "Top pick is still La Mia Famiglia in Cabo Rojo (about $2,850 for 8 hrs, BYO food and drinks, no corkage).",
    "Scouting trip is Thu Dec 3 – Sun Dec 6, 2026, likely arriving Thursday night. Tour requests and San Juan quotes have gone out. Nothing is booked, and no date is held.",
    "Photos of every venue still in play are in the Venues tab, so you can decide what you actually want to see."
  ],

  needFromYou: [
    { q: "Confirm Hacienda Santiago’s tour for Sat Dec 5 at 8:30 AM?", options: ["Yes, confirm it", "No, skip Santiago"], note: "They made an exception to their usual Mon/Tue tour days. Dorado to Cabo Rojo is about a 2-hour drive, so a Saturday La Mia Famiglia visit around noon can still work." },
    { q: "Which Thursday-night flight should we get ready to book?", options: ["Frontier 5 PM from FLL (~$228 for both)", "JetBlue 7:10 PM from FLL (~$434)", "I'll tell you another option"], note: "Nothing is booked until you say so. A Thursday-night arrival means Friday and Saturday tours only." }
  ],

  // status: "both" = both original Nov dates open, "nov13" / "nov20" = those dates, "tbd" = date unconfirmed
  // ownFood / ownDrinks: true, false, or null (unknown)
  // now: short latest status line shown on the venue card
  // photos: file names inside images/<slug>/
  venues: [
    { slug: "la-mia-famiglia", name: "Hacienda La Mia Famiglia", town: "Cabo Rojo", status: "tbd",
      price: "About $2,850 for 8 hrs (est.)", priceNote: "$2,500 for 6 hrs; 7th hr $150, then $200/hr",
      ends: "Midnight", ownFood: true, ownDrinks: true, corkage: "No corkage",
      distance: "About 2.5 hrs from SJU (est.)",
      take: "Top pick. Covered gazebo for 100, our own food and drinks, no corkage, cheap. $500 holds the date.",
      now: "Tour offered Friday the 4th or Saturday the 5th from 12:00–3:30 PM — still being clarified which day Michelle meant.",
      includes: "Covered gazebo, bar, stage, 100 chairs, tables, ice, generator, security, A/C dressing room. Free on-site ceremony.",
      link: "https://haciendalmf.com", linkLabel: "haciendalmf.com",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg"] },

    { slug: "hacienda-santiago", name: "Hacienda Santiago", town: "Dorado", status: "tbd",
      price: "Packages PDF; venue-only price not given", priceNote: "",
      ends: "Not stated", ownFood: true, ownDrinks: true, corkage: "$7 per guest if we bring the alcohol (bartender, glasses, napkins and ice included; we supply liquor and mixers)",
      distance: "About 35 min from SJU (est.)",
      take: "Pretty gardens and a covered gazebo near San Juan. We can bring our own food and drinks. Nov 13 and 20, 2027 are booked.",
      now: "Tour offered Sat Dec 5 at 8:30 AM (pending our confirmation). Open Sept 4, 18 and 25, 2027. BYO food and drinks; $7/guest corkage with bartender.",
      link: "https://haciendasantiagopr.com/", linkLabel: "haciendasantiagopr.com",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg"] },

    { slug: "campo-rico", name: "Hacienda Campo Rico (Mi Casa)", town: "Carolina", status: "tbd",
      price: "$11,484.50 for 8 hrs (Sept quote)", priceNote: "Includes A/C hall, kitchen, chairs, non-alcoholic bar. About $20K with their alcohol (est.)",
      ends: "Not stated", ownFood: true, ownDrinks: false, corkage: "Their bar only; wine/champagne $20 per bottle",
      distance: "About 15 min from SJU (est.)",
      take: "A/C hall near the hotels is a great rain plan, but their bar makes it pricey. Caterer from their list.",
      now: "Tour requested for Friday Dec 4 at 9 or 10 AM (or Thursday before 2 PM). Waiting for a reply. Also asked about the 2027 alternate Saturdays.",
      link: "https://haciendacamporico.com/venue/", linkLabel: "haciendacamporico.com",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg"] },

    { slug: "siesta-alegre", name: "Hacienda Siesta Alegre", town: "Río Grande", status: "tbd",
      price: "About $7,700 for 8 hrs (Sept rate, est.)", priceNote: "$5,500 for 6 hrs + 2 hrs $2,200; plus 22% service and 11.5% tax",
      ends: "Not stated", ownFood: true, ownDrinks: false, corkage: "Their bar only",
      distance: "About 40 min from SJU (est.)",
      take: "Classic hacienda with a free bridal-suite night. Their bar is required. Need November prices.",
      now: "Tour requested for Friday Dec 4 around noon or 1 PM (or Thursday afternoon). Waiting for a reply. Also asked about the alternate Saturdays.",
      link: "https://haciendasiestaalegre.com/", linkLabel: "haciendasiestaalegre.com",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg","7.jpg","8.jpg"] },

    { slug: "casa-de-espana", name: "Casa de España", town: "Old San Juan", status: "tbd",
      price: "$5,352 for 6 hrs (Sept quote)", priceNote: "1 extra hr max, $800",
      ends: "Midnight (1 am with the extra hour)", ownFood: true, ownDrinks: true, corkage: "No corkage",
      distance: "About 15 min from SJU (est.)",
      take: "Best bring-your-own deal in the city, with an A/C salon (Salón de los Espejos) and a patio. Not a hacienda.",
      now: "Tour requested for Friday Dec 4 at 2 or 3 PM (or Thursday afternoon). Also asked about Nov 6, the September Saturdays and Oct 2. Waiting for a reply.",
      link: "https://www.casadeespanapr.com/bodas", linkLabel: "casadeespanapr.com",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg"] },

    { slug: "flmm", name: "Fundación Luis Muñoz Marín", town: "Trujillo Alto", status: "tbd",
      price: "Space-only: Auditorio $1,983, Multiusos $2,638, Teodoro Vidal $3,263, plus IVU", priceNote: "Official rates as of March 1, 2025. Gardens/plazas about $1,038–$1,203 + IVU",
      ends: "Not stated", ownFood: true, ownDrinks: true, corkage: "They rent the space empty; we bring everything",
      distance: "About 25 min from SJU (est.)",
      take: "The clearest published venue-only rental in the metro area, with indoor salons and historic gardens. Not a hotel dinner.",
      now: "Empty-space rental. Open Sept 11, 18 and 25 and Oct 2, 2027. On Nov 6 only the Teodoro Vidal space is taken. Tour requested for Fri Dec 4 at 4 or 4:30 PM. Also asked about Sept 4.",
      link: "https://luismunozmarin.org/alquila-un-espacio/", linkLabel: "luismunozmarin.org",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg","7.jpg"] },

    { slug: "casa-blanca", name: "Museo Casa Blanca", town: "Old San Juan", status: "tbd",
      price: "Quote requested", priceNote: "ICP historic-house rental; no public price list",
      ends: "Not stated", ownFood: null, ownDrinks: null, corkage: "Catering and alcohol rules not published",
      distance: "About 20 min from SJU (est.)",
      take: "A 16th-century garden in Old San Juan. Reception would be outdoors in the courtyard; indoor rooms are better for photos. Capacity may be tight at 100 for a seated dinner, and rain backup is weak.",
      now: "Quote requested (with Asilo, through the ICP rentals office). Waiting for a reply.",
      link: "https://www.icp.pr.gov/nuestros-espacios-de-alquiler/", linkLabel: "icp.pr.gov",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg","7.jpg","8.jpg"] },

    { slug: "asilo", name: "Asilo de Beneficencia", town: "Old San Juan", status: "tbd",
      price: "Quote requested", priceNote: "ICP headquarters; no public price list",
      ends: "Not stated", ownFood: null, ownDrinks: null, corkage: "Catering and alcohol rules not published",
      distance: "About 20 min from SJU (est.)",
      take: "A monumental 1840s building near El Morro, organized around two interior patios. More room than Casa Blanca, same booking office.",
      now: "Quote requested (with Casa Blanca, through the ICP rentals office). Waiting for a reply.",
      link: "https://www.icp.pr.gov/nuestros-espacios-de-alquiler/", linkLabel: "icp.pr.gov",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg"] },

    { slug: "la-princesa", name: "Edificio y Paseo La Princesa", town: "Old San Juan", status: "tbd",
      price: "Quote requested", priceNote: "PRTC facility rental; no public price list",
      ends: "Not stated", ownFood: true, ownDrinks: null, corkage: "You hire vendors and furnish the space; alcohol rules not published",
      distance: "About 20 min from SJU (est.)",
      take: "Historic waterfront setting you furnish and cater yourself — closer to a bring-your-own party than a hotel ballroom. Some spaces are outdoor and public-adjacent, and it is a government permit process.",
      now: "Quote requested. Waiting for a reply.",
      link: "https://tourism.pr.gov/use-of-prtc-facilities/", linkLabel: "tourism.pr.gov",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg"] },

    { slug: "veranda", name: "Veranda Rooftop", town: "Condado, San Juan", status: "tbd",
      price: "Quote requested", priceNote: "Private rooftop for about 10–100 guests",
      ends: "Not stated", ownFood: null, ownDrinks: null, corkage: "In-house kitchen is mentioned on their blog; BYO not confirmed",
      distance: "About 15 min from SJU (est.)",
      take: "A private Condado rooftop with ocean views, sized for about 100. Rain backup is the open question, and we still need to confirm food and bar rules.",
      now: "Quote requested. Waiting for a reply.",
      link: "https://www.verandarooftoppr.com/weddings", linkLabel: "verandarooftoppr.com",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg","7.jpg"] },

    { slug: "mapr", name: "Museo de Arte de Puerto Rico", town: "Santurce", status: "tbd",
      price: "Quote requested", priceNote: "Gran Salón Triple-S (up to 200 banquet) and sculpture garden; salon is rented unfurnished",
      ends: "Not stated", ownFood: null, ownDrinks: null, corkage: "Catering and alcohol rules not confirmed",
      distance: "About 15 min from SJU (est.)",
      take: "An art museum with a real indoor ballroom you furnish yourself, plus a sculpture garden for ceremony or cocktails. Confirm catering rules so it does not turn into a required in-house dinner.",
      now: "Quote requested (follow-up to an earlier email they never answered). Waiting for a reply.",
      link: "https://mapr.org/bodas-en-el-museo-de-arte-de-puerto-rico/", linkLabel: "mapr.org",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg","7.jpg","8.jpg"] },

    { slug: "bacardi", name: "Casa Bacardí Pavilion", town: "Cataño", status: "tbd",
      price: "Quote after their event form", priceNote: "Pavilion holds 150–175 banquet or 200+ cocktail",
      ends: "Not stated", ownFood: null, ownDrinks: null, corkage: "BYO drinks are the big open question at a rum distillery",
      distance: "About 25 min from SJU, or ferry from Old San Juan (est.)",
      take: "A genuinely fun, non-hotel reception under Félix Candela’s covered pavilion, with ocean views. Ranked lower because bring-your-own drinks may not be allowed.",
      now: "They want the event request form filled out before they will quote: puertorico.tripleseat.com/party_request/29648.",
      link: "https://www.bacardi.com/us/en/casa-bacardi/venue-hire/", linkLabel: "bacardi.com",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg","6.jpg"] },

    { slug: "tres-casitas", name: "Hacienda Tres Casitas", town: "Cabo Rojo", status: "both",
      price: "Custom quote coming", priceNote: "Full-property buyout for 100",
      ends: "Flexible with a buyout (to confirm)", ownFood: true, ownDrinks: true, corkage: "Corkage not stated",
      distance: "About 2.5 hrs from SJU (est.)",
      take: "Private and flexible, but they usually cap at 50. Tour to make sure 100 fits.",
      link: "https://haciendatrescasitas.com/wedding/", linkLabel: "haciendatrescasitas.com",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg"] },

    { slug: "marias-luxury-villa", name: "María's Luxury Villa", town: "Rincón", status: "both",
      price: "$10,543.50 for 3 nights", priceNote: "Includes the villa stay + $3,000 event fee; refundable deposit TBD. No 8-hr space-only option",
      ends: "Not stated", ownFood: true, ownDrinks: true, corkage: "Bring everything ourselves",
      distance: "About 2.5 hrs from SJU (est.)",
      take: "Beach villa for 100 with lodging for us. Pricier, and we bring every rental. (Its sister Villa Bajo Blanco only fits 40.)",
      link: "https://www.mariasbeach.com/", linkLabel: "mariasbeach.com",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg"] },

    { slug: "villa-flor", name: "Hacienda Villa Flor", town: "Peñuelas", status: "tbd",
      price: "$1,700 for 8 hrs", priceNote: "Tables, chairs, stage, cleaning, parking for 100",
      ends: "Not answered", ownFood: null, ownDrinks: null, corkage: "Not answered",
      distance: "About 1.5 hrs from SJU, near Ponce (est.)",
      take: "Cheapest hacienda rent so far. Still need the date, end time and BYO answers.",
      link: "https://haciendavillaflor.com/", linkLabel: "haciendavillaflor.com",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg"] },

    { slug: "el-jibarito", name: "Hacienda El Jibarito", town: "San Sebastián", status: "nov20",
      price: "$4,175.68 for 8 hrs", priceNote: "Event hall at a hotel",
      ends: "1:00 am", ownFood: true, ownDrinks: true, corkage: "No corkage if we bring our own food",
      distance: "About 2 hrs from SJU (est.)",
      take: "Great terms and the latest end time, but only for the backup date (Nov 20).",
      link: "https://www.haciendaeljibarito.com/eventos/", linkLabel: "haciendaeljibarito.com",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg","5.jpg"] },

    { slug: "munoz", name: "Hacienda Muñoz", town: "San Lorenzo", status: "nov13",
      price: "Their food: $47–$65 per person", priceNote: "$1,000 deposit to hold",
      ends: "11 pm", ownFood: false, ownDrinks: true, corkage: "Corkage not stated",
      distance: "About 45 min from SJU (est.)",
      take: "Rustic coffee hacienda, fun vibe. Their food only, open-air with no A/C, ends early.",
      link: "https://haciendamunozpr.com/blogs/news/events-at-hacienda-munoz", linkLabel: "haciendamunozpr.com",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg"] },

    { slug: "villa-sotomayor", name: "Hacienda Villa Sotomayor", town: "Adjuntas", status: "tbd",
      price: "$300 gazebo or $350 A/C hall", priceNote: "Hours not stated. Gazebo fits 350; hall fits 150 (up stairs)",
      ends: "Not stated", ownFood: true, ownDrinks: null, corkage: "Not answered",
      distance: "About 2 hrs from SJU, in the mountains (est.)",
      take: "Super cheap mountain option. Far for guests, and date and alcohol rules unknown.",
      link: "https://haciendavillasotomayor.com", linkLabel: "haciendavillasotomayor.com",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg"] },

    { slug: "castillo-serralles", name: "Castillo Serrallés", town: "Ponce", status: "tbd",
      price: "$1,700 terrace, 6 pm–midnight", priceNote: "Published rates + 11.5% tax; ceremony area +$200–$500",
      ends: "Midnight", ownFood: true, ownDrinks: true, corkage: "No corkage",
      distance: "About 1.5 hrs from SJU (est.)",
      take: "Dramatic castle, cheap, BYO. Strict noise limits after 10 pm and no reply yet.",
      link: "https://museocastilloserrallespr.com/", linkLabel: "museocastilloserrallespr.com",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg"] },

    { slug: "el-bungalow", name: "El Bungalow", town: "Aguada", status: "nov20",
      price: "6-hr rental (quote in their PDF)", priceNote: "",
      ends: "Midnight", ownFood: false, ownDrinks: true, corkage: "No corkage",
      distance: "About 2.25 hrs from SJU (est.)",
      take: "Backup-date only, and their food is required. Low on the list.",
      link: "https://salonbungalow.com/decoracion/", linkLabel: "salonbungalow.com",
      photos: ["1.jpg","2.jpg","3.jpg","4.jpg"] }
  ],

  ruledOut: [
    { name: "Los Jardines del Castillo (Trujillo Alto)", why: "Too expensive." },
    { name: "Hacienda Azucena (Río Grande)", why: "$45K all-inclusive, no venue-only price." },
    { name: "Hacienda El Lago (Cayey)", why: "Both dates booked." },
    { name: "Hacienda El Amanecer (Camuy)", why: "Both Saturdays booked; offered Sundays." },
    { name: "Finca La Zafra (Gurabo)", why: "Their food required, $12K minimum." },
    { name: "Montis Fiesta (Hatillo)", why: "Max 80 guests, daytime only." },
    { name: "Pelican Point (Rincón)", why: "Property sold." },
    { name: "Museo de Arte de Ponce", why: "Closed for renovations until 2028." },
    { name: "Jardín Botánico de Caguas", why: "No private events Sept–Jan." },
    { name: "Hacienda Tres Ángeles (Adjuntas)", why: "Doesn't host weddings." },
    { name: "Villa Bajo Blanco (Rincón)", why: "Fits only 40 (its sister María's Luxury Villa is in play)." },
    { name: "The Gallery Inn (Old San Juan)", why: "Max 40 for dinner." },
    { name: "Hotel El Convento, Condado Vanderbilt, Antiguo Casino", why: "Fancy hotel-style, $20K–$25K food minimums." },
    { name: "Hilton Ponce", why: "Ballroom packages, not our vibe." }
  ],

  // Newest first. Copy an entry, change the fields, put it at the top.
  // tone: "good" (green), "wait" (amber), "bad" (red), or "" (neutral)
  journal: [
    { date: "Nov 30", time: "12:15 PM", title: "Venue photos are on the site", text: "Every venue still in play now has a photo carousel of real pictures of the place, so you and Cristal can decide what you actually want to tour. Los Jardines del Castillo is marked ruled out (too expensive). The Gallery Inn was already out (max 40 for dinner).", tag: "Website", tone: "good" },
    { date: "Nov 30", time: "11:00 AM", title: "Santiago offered Saturday at 8:30 AM", text: "Marianna can tour the hacienda this Saturday, Dec 5, at 8:30 AM — pending your confirmation. Sept 4, 18 and 25, 2027 are open. You can bring your own food and drinks; if you bring the alcohol there is a $7 per guest corkage that covers the bartender, glasses, napkins and ice. Nov 13 and 20 are booked.", tag: "Tour offer", tone: "good" },
    { date: "Nov 13", time: "10:53 AM", title: "La Mia Famiglia: video tour confirmed", text: "Judith Rodriguez confirmed a video tour today, Fri Nov 13, at 12:30 PM Eastern (1:30 PM Puerto Rico time). She will call from the hacienda. This is right after the Los Jardines del Castillo FaceTime at 12:00 PM Eastern.", tag: "Video tour", tone: "good" },
    { date: "Nov 12", time: "6:01 PM", title: "Video tours: one confirmed, five pending", text: "Confirmed: FaceTime with Los Jardines del Castillo (Trujillo Alto) on Fri Nov 13 at 12:00 PM Eastern (1:00 PM Puerto Rico time), with Carol Castillo. Video-tour requests went out Nov 12 to Hacienda Siesta Alegre, Hacienda Campo Rico, Casa de España, Hacienda Santiago and Hacienda La Mia Famiglia; still waiting on replies. Windows we asked for: Fri Nov 13, 12–1 PM or after 5 PM Eastern, or Sat Nov 14, 9 AM–noon Eastern.", tag: "Video tour", tone: "good" },
    { date: "Nov 6", time: "12:14 PM", title: "Scouting trip: prefer Thu–Sun", text: "You and Cristal want a Thursday-to-Sunday trip rather than a full work week. Site options and tour drafts were switched to Thu–Sun windows. No date is locked yet.", tag: "Preference", tone: "" },
    { date: "Oct 30", time: "3:59 PM", title: "María's Luxury Villa (Rincón): both dates open", text: "Villa Bajo Blanco only fits 40, so they offered their sister beach villa for 100. $10,543.50 for a 3-night stay including a $3,000 event fee. We bring everything.", tag: "Available", tone: "good" },
    { date: "Oct 30", time: "3:45 PM", title: "Hacienda Cadenas (Carolina): wants their web form", text: "Prices only come by filling in the contact form on their site.", tag: "Form needed", tone: "wait" },
    { date: "Oct 30", time: "1:15 PM", title: "Hacienda Santiago (Dorado): packages, no date yet", text: "Sent a packages PDF but didn't confirm Nov 13 or 20 or answer the BYO questions. Tours Mon and Tue by appointment.", tag: "Date unconfirmed", tone: "wait" },
    { date: "Oct 30", time: "10:31 AM", title: "Hacienda Tres Ángeles: no weddings", text: "They don't rent for weddings or private parties.", tag: "Ruled out", tone: "bad" },
    { date: "Oct 30", time: "8:39 AM", title: "Jardín Botánico de Caguas: unavailable", text: "No private events Sept–Jan because of their holiday programming.", tag: "Ruled out", tone: "bad" },
    { date: "Oct 29", time: "4:22 PM", title: "Hacienda El Jibarito: Nov 20 only", text: "Hall $4,175.68 for 8 hrs, until 1 am, our own food and drinks with no corkage.", tag: "Nov 20 only", tone: "wait" },
    { date: "Oct 29", time: "3:21 PM", title: "Hacienda Villa Sotomayor: prices", text: "Gazebo for 350 at $300 or A/C hall for 150 at $350. Own food OK. Date not confirmed.", tag: "Date unconfirmed", tone: "wait" },
    { date: "Oct 29", time: "3:19 PM", title: "Hacienda La Mia Famiglia: both dates open", text: "$2,500 for 6 hrs in a covered gazebo (about $2,850 for 8). Own food and drinks, no corkage. Ends midnight. $500 holds the date.", tag: "Available", tone: "good" },
    { date: "Oct 29", time: "10:46 AM", title: "Los Jardines del Castillo: both dates open", text: "Their food required; own alcohol with no corkage, bartender included. 6-hr packages.", tag: "Available", tone: "good" },
    { date: "Oct 29", time: "10:20 AM", title: "Hacienda Tres Casitas: both dates open", text: "Own food and drinks OK. 100 guests means a full buyout; custom quote coming.", tag: "Available", tone: "good" },
    { date: "Oct 29", time: "9:38 AM", title: "El Bungalow: Nov 20 only", text: "6-hr rental ending midnight, their food only, own alcohol OK.", tag: "Nov 20 only", tone: "wait" },
    { date: "Oct 29", time: "8:50 AM", title: "Montis Fiesta: too small", text: "Max 80 guests and daytime only.", tag: "Ruled out", tone: "bad" },
    { date: "Oct 29", time: "8:42 AM", title: "Museo de Arte de Ponce: closed", text: "Renovations until 2028.", tag: "Ruled out", tone: "bad" },
    { date: "Oct 29", time: "8:41 AM", title: "Hacienda El Amanecer: booked", text: "Both Saturdays taken; offered Sun Nov 14 or 21.", tag: "Booked", tone: "bad" },
    { date: "Oct 29", time: "8:40 AM", title: "Hacienda Villa Flor: $1,700 for 8 hrs", text: "Includes tables, chairs, stage, cleaning and parking. Date and BYO not answered yet.", tag: "Date unconfirmed", tone: "wait" },
    { date: "Oct 29", time: "7:18 AM", title: "Hacienda Muñoz: Nov 13 open", text: "Their food only ($47–$65 per person), own drinks OK, ends 11 pm.", tag: "Available", tone: "good" },
    { date: "Oct 28", time: "7:27 PM", title: "Hacienda El Lago: booked", text: "Both dates taken.", tag: "Booked", tone: "bad" },
    { date: "Oct 28", time: "6:16 PM", title: "Finca La Zafra: no venue-only rental", text: "Their food required, $12K minimum.", tag: "Ruled out", tone: "bad" },
    { date: "Oct 28", time: "5:44 PM", title: "Pelican Point: sold", text: "The property is no longer rented.", tag: "Ruled out", tone: "bad" },
    { date: "Oct 28", time: "5:39 PM", title: "Quote requests sent to 27 venues", text: "Asked each for the 8-hr venue-only price, latest end time, and whether we can bring our own food and alcohol.", tag: "", tone: "" },
    { date: "Oct 28", time: "", title: "Hacienda Azucena ruled out", text: "$45K all-inclusive with no venue-only price.", tag: "Ruled out", tone: "bad" },
    { date: "Oct 28", time: "", title: "Date moved to Sat Nov 13, 2027", text: "Moved from September for lower hurricane risk. Backup: Sat Nov 20.", tag: "Decision", tone: "" },
    { date: "Oct 28", time: "", title: "Puerto Rico it is", text: "Picked over Cartagena and Miami. About 100 guests, a fun party, haciendas preferred, our own food and drinks preferred.", tag: "Decision", tone: "" }
  ],

  trip: {
    dates: "Scouting trip: Thu Dec 3 – Sun Dec 6, 2026. Thursday night arrival is likely (flight not booked yet).",
    days: [
      { day: "Thu · Arrive", plan: "Evening flight into SJU. No Thursday tours planned if you land at night." },
      { day: "Fri · Metro / east", plan: "Hoping to tour Campo Rico, Siesta Alegre, Casa de España, and Fundación Luis Muñoz Marín (asked for 4 or 4:30 PM). Times still depend on venue replies." },
      { day: "Sat · Dorado then Cabo Rojo", plan: "Hacienda Santiago offered 8:30 AM (pending your OK). Then drive about 2 hours to Cabo Rojo for La Mia Famiglia, which offered Friday or Saturday 12:00–3:30 PM — still clarifying which day." },
      { day: "Sun · Fly home", plan: "Morning flight. Nothing is booked until you say so." }
    ],
    tour: ["Hacienda Santiago (Sat 8:30 AM, pending confirmation)", "Hacienda La Mia Famiglia (Fri or Sat 12:00–3:30 PM, being clarified)", "Hacienda Campo Rico (Mi Casa)", "Hacienda Siesta Alegre", "Casa de España", "Fundación Luis Muñoz Marín (asked for Fri 4–4:30 PM)"],
    flights: [
      { route: "FLL → SJU · Dec 3–6", fare: "Frontier 5:00 PM nonstop from Fort Lauderdale, about $228 for both (cheapest Thursday-night option, checked Nov 26). JetBlue 7:10 PM from FLL about $434. Nothing is booked.", href: "https://www.google.com/travel/flights/search?tfs=EAAaHhIKMjAyNi0xMi0wM2oHCAESA0ZMTHIHCAESA1NKVRoeEgoyMDI2LTEyLTA2agcIARIDU0pVcgcIARIDRkxMQAFIAZgBAQ&curr=USD&hl=en" }
    ],
    flightNote: "Round trip for two, checked late November 2026. Prices move fast. A car is needed: Santiago in Dorado is about 35 minutes from SJU; La Mia Famiglia in Cabo Rojo is about 2 hours from Dorado and 2.5 hours from SJU.",
    other: [
      "Thursday-night arrival means Friday and Saturday tours only.",
      "Confirm Santiago’s Saturday 8:30 AM offer, and which day La Mia Famiglia meant by “viernes 5.”"
    ]
  }
};

