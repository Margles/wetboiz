// Daily space background for wetboiz.com. Published to /assets/bg.js by digest/site.py.
// Loaded in <head> (not deferred) so it can set --bg-img on <html> before the first paint; once the page is
// parsed it adds the image credit below the card (ESA/Hubble and ESA/Webb images are CC BY 4.0: the credit
// must be visible). Image files are in the website repo: /assets/bg/<id>-s.webp (short side 1100 px),
// -l.webp (covers 2560x1440), -x.webp (covers 3840x2160; only when the original is that big).
// Day k, counted from 2026-01-01 in the visitor's local time, shows IMAGES[k % IMAGES.length].
// ?bg=N in the URL shows entry N instead (for previewing). The list is written by .claude/bg/make_js.py.
(function () {
  "use strict";
  // [id, source page, title, telescope, credit, has -x size]
  var IMAGES = [
    ["heic0715a", "https://esahubble.org/images/heic0715a/", "NGC 3603", "Hubble", "NASA, ESA and the Hubble Heritage (STScI/AURA)-ESA/Hubble Collaboration", 1],
    ["weic2509a", "https://esawebb.org/images/weic2509a/", "M83 in mid-infrared", "Webb", "ESA/Webb, NASA & CSA, A. Adamo (Stockholm University) and the FEAST JWST team", 0],
    ["heic1105a", "https://esahubble.org/images/heic1105a/", "Tarantula Nebula", "Hubble", "NASA, ESA", 1],
    ["potm2508a", "https://esawebb.org/images/potm2508a/", "Dusty wisps round a dusty disc", "Webb", "ESA/Webb, NASA & CSA, M. Villenave et al.", 1],
    ["heic1509a", "https://esahubble.org/images/heic1509a/", "Westerlund 2", "Hubble", "NASA, ESA, the Hubble Heritage Team (STScI/AURA), A. Nota (ESA/STScI), and the Westerlund 2 Science Team\r\nThe original observations of Westerlund 2 were obtained by the science team: Antonella Nota (ESA/STScI), Elena Sabbi (STScI), Eva Grebel and Peter Zeidler (Astronomisches Rechen-Institut Heidelberg), Monica Tosi (INAF, Osservatorio Astronomico di Bologna), Alceste Bonanos (National Observatory of Athens, Astronomical Institute), Carol Christian (STScI/AURA) and Selma de Mink (University of Amsterdam). Follow-up observations were made by the Hubble Heritage team: Zoltan Levay (STScI), Max Mutchler, Jennifer Mack, Lisa Frattare, Shelly Meyett, Mario Livio, Carol Christian (STScI/AURA), and Keith Noll (NASA/GSFC).", 1],
    ["carinanebula3", "https://esawebb.org/images/carinanebula3/", "Jets in the Carina Nebula", "Webb", "NASA, ESA, CSA, and STScI, J. DePasquale (STScI)", 1],
    ["potw2242a", "https://esahubble.org/images/potw2242a/", "Herbig-Haro 1 and 2", "Hubble", "ESA/Hubble & NASA, B. Reipurth, B. Nisini", 1],
    ["weic2322a", "https://esawebb.org/images/weic2322a/", "HH 211", "Webb", "ESA/Webb, NASA, CSA, T. Ray (Dublin Institute for Advanced Studies)", 1],
    ["potw2535a", "https://esahubble.org/images/potw2535a/", "NGC 7456", "Hubble", "ESA/Hubble & NASA, D. Thilker", 1],
    ["weic2205a", "https://esawebb.org/images/weic2205a/", "Cosmic Cliffs, Carina Nebula", "Webb", "NASA, ESA, CSA, and STScI", 1],
    ["heic0707a", "https://esahubble.org/images/heic0707a/", "Carina Nebula", "Hubble", "NASA, ESA, N. Smith (University of California, Berkeley), and The Hubble Heritage Team (STScI/AURA)", 1],
    ["weic2620a", "https://esawebb.org/images/weic2620a/", "NGC 7129", "Webb", "NASA, ESA, CSA, STScI; Image Processing: A. Pagan (STScI)", 1],
    ["heic0109a", "https://esahubble.org/images/heic0109a/", "Red Spider Nebula", "Hubble", "ESA & Garrelt Mellema (Leiden University, the Netherlands)", 1],
    ["weic2407a", "https://esawebb.org/images/weic2407a/", "NGC 604", "Webb", "NASA, ESA, CSA, STScI", 1],
    ["heic1007a", "https://esahubble.org/images/heic1007a/", "Mystic Mountain, Carina Nebula", "Hubble", "NASA, ESA, M. Livio and the Hubble 20th Anniversary Team (STScI)", 0],
    ["weic2426a", "https://esawebb.org/images/weic2426a/", "IC 2163 and NGC 2207", "Hubble and Webb", "NASA, ESA, CSA, STScI", 1],
    ["heic0702a", "https://esahubble.org/images/heic0702a/", "NGC 602", "Hubble", "NASA, ESA and the Hubble Heritage Team (STScI/AURA)-ESA/Hubble Collaboration", 1],
    ["weic2601a", "https://esawebb.org/images/weic2601a/", "Helix Nebula", "Webb", "NASA, ESA, CSA, STScI, A. Pagan (STScI)", 1],
    ["opo0006a", "https://esahubble.org/images/opo0006a/", "Light and shadow in the Carina Nebula", "Hubble", "NASA/ESA, The Hubble Heritage Team (AURA/STScI)", 0],
    ["weic2307a", "https://esawebb.org/images/weic2307a/", "Wolf-Rayet 124", "Webb", "NASA, ESA, CSA, STScI, Webb ERO Production Team", 1],
    ["heic1403a", "https://esahubble.org/images/heic1403a/", "Barred spiral galaxy M83", "Hubble", "NASA, ESA, and the Hubble Heritage Team (STScI/AURA)Acknowledgement: William Blair (Johns Hopkins University)", 1],
    ["weic2422a", "https://esawebb.org/images/weic2422a/", "Digel Cloud 2S", "Webb", "NASA, ESA, CSA, STScI, M. Ressler (NASA-JPL)", 1],
    ["heic1819a", "https://esahubble.org/images/heic1819a/", "Cosmic shadow of HBC 672", "Hubble", "NASA, ESA, and STScI", 1],
    ["potm2308a", "https://esawebb.org/images/potm2308a/", "A feast for the eyes", "Webb", "ESA/Webb, NASA & CSA, A. Adamo (Stockholm University) and the FEAST JWST team", 1],
    ["heic0206c", "https://esahubble.org/images/heic0206c/", "Cone Nebula", "Hubble", "NASA, Holland Ford (JHU), the ACS Science Team and ESA", 1],
    ["weic2319a", "https://esawebb.org/images/weic2319a/", "Herbig-Haro 46/47", "Webb", "NASA, ESA, CSA, J. DePasquale (STScI)", 1],
    ["heic0506a", "https://esahubble.org/images/heic0506a/", "Whirlpool Galaxy (M51)", "Hubble", "NASA, ESA, S. Beckwith (STScI), and The Hubble Heritage Team (STScI/AURA)", 1],
    ["potm2402a", "https://esawebb.org/images/potm2402a/", "A galactic treasury", "Webb", "ESA/Webb, NASA & CSA, A. Leroy, J. Lee and the PHANGS Team", 1],
    ["heic2007a", "https://esahubble.org/images/heic2007a/", "Tapestry of Blazing Starbirth (NGC 2014 and NGC 2020)", "Hubble", "NASA, ESA, and STScI", 1],
    ["weic2328a", "https://esawebb.org/images/weic2328a/", "Sagittarius C", "Webb", "NASA, ESA, CSA, STScI, S. Crowe (UVA)", 1],
    ["potw2239a", "https://esahubble.org/images/potw2239a/", "NGC 5495", "Hubble", "ESA/Hubble & NASA, J. Greene Acknowledgement: R. Colombari", 0],
    ["weic2326a", "https://esawebb.org/images/weic2326a/", "Crab Nebula", "Webb", "NASA, ESA, CSA, STScI, T. Temim (Princeton University)", 1],
    ["potw2536a", "https://esahubble.org/images/potw2536a/", "N44C, Large Magellanic Cloud", "Hubble", "ESA/Hubble & NASA, C. Murray, J. Maíz Apellániz", 0],
    ["potm2512a", "https://esawebb.org/images/potm2512a/", "Dwarf stars in a glittering sky", "Webb", "ESA/Webb, NASA & CSA, V. Almendros-Abad, M. Guarcello, K. Monsch, and the EWOCS team.", 1],
    ["potw1923a", "https://esahubble.org/images/potw1923a/", "NGC 4051", "Hubble", "ESA/Hubble & NASA, D. Crenshaw and O. Fox", 1],
    ["potm2305a", "https://esawebb.org/images/potm2305a/", "Webb peers behind bars", "Webb", "ESA/Webb, NASA & CSA, J. Lee and the PHANGS-JWST Team", 1],
    ["potw2232a", "https://esahubble.org/images/potw2232a/", "Cloudscape in the Orion Nebula", "Hubble", "ESA/Hubble & NASA, J. Bally Acknowledgement: M. H. Özsaraç", 1],
    ["potm2506a", "https://esawebb.org/images/potm2506a/", "A starburst in infrared", "Webb", "ESA/Webb, NASA & CSA, A. Bolatto", 1],
    ["potw2508a", "https://esahubble.org/images/potw2508a/", "Veil Nebula", "Hubble", "ESA/Hubble & NASA, R. Sankrit", 1],
    ["weic2513a", "https://esawebb.org/images/weic2513a/", "Cat’s Paw Nebula", "Webb", "NASA, ESA, CSA, STScI", 1],
    ["heic0822a", "https://esahubble.org/images/heic0822a/", "WR 25 and Tr16-244, Carina Nebula", "Hubble", "NASA, ESA and Jesús Maíz Apellániz (Instituto de Astrofísica de Andalucía, Spain)", 1],
    ["pillarsofcreation_composite", "https://esawebb.org/images/pillarsofcreation_composite/", "Pillars of Creation", "Webb", "NASA, ESA, CSA, STScI, J. DePasquale (STScI), A. Pagan (STScI), A. M. Koekemoer (STScI)", 1],
    ["heic1520a", "https://esahubble.org/images/heic1520a/", "Veil Nebula", "Hubble", "NASA, ESA, Hubble Heritage Team", 1],
    ["weic2425a", "https://esawebb.org/images/weic2425a/", "NGC 602", "Webb", "ESA/Webb, NASA & CSA, P. Zeidler, E. Sabbi, A. Nota, M. Zamani (ESA/Webb)", 1],
    ["heic1307a", "https://esahubble.org/images/heic1307a/", "Horsehead Nebula in infrared", "Hubble", "NASA, ESA, and the Hubble Heritage Team (AURA/STScI)", 0],
    ["potm2405a", "https://esawebb.org/images/potm2405a/", "Fireworks of stellar starbursts", "Webb", "ESA/Webb, NASA & CSA, A. Adamo (Stockholm University) and the FEAST JWST team", 1],
    ["heic1118a", "https://esahubble.org/images/heic1118a/", "Star-forming region S106", "Hubble", "NASA & ESA", 1],
    ["weic2303a", "https://esawebb.org/images/weic2303a/", "Chamaeleon I molecular cloud", "Webb", "NASA, ESA, CSA, and M. Zamani (ESA/Webb); Science: F. Sun (Steward Observatory), Z. Smith (Open University), and the Ice Age ERS Team.", 1],
    ["potw2445a", "https://esahubble.org/images/potw2445a/", "NGC 1672", "Hubble", "ESA/Hubble & NASA, O. Fox, L. Jenkins, S. Van Dyk, A. Filippenko, J. Lee and the PHANGS-HST Team, D. de Martin (ESA/Hubble), M. Zamani (ESA/Hubble)", 1],
    ["weic2316a", "https://esawebb.org/images/weic2316a/", "Rho Ophiuchi", "Webb", "NASA, ESA, CSA, STScI, K. Pontoppidan (STScI), A. Pagan (STScI)", 1],
    ["potw2143a", "https://esahubble.org/images/potw2143a/", "NGC 2903", "Hubble", "ESA/Hubble & NASA, L. Ho, J. Lee and the PHANGS-HST Team", 1],
    ["weic2208a", "https://esawebb.org/images/weic2208a/", "Stephan’s Quintet", "Webb", "NASA, ESA, CSA, and STScI", 1],
    ["heic2413a", "https://esahubble.org/images/heic2413a/", "R Aquarii", "Hubble", "NASA, ESA, M. Stute, M. Karovska,  D. de Martin & M. Zamani (ESA/Hubble)", 1],
    ["weic2612a", "https://esawebb.org/images/weic2612a/", "Cigar Galaxy (M82)", "Hubble and Webb", "NASA, ESA, CSA, A. Smercina (STScI), T. Williams (University of Manchester). Image processing: A. Pagan (STScI).", 1],
    ["heic1006a", "https://esahubble.org/images/heic1006a/", "Messier 66, Leo Triplet", "Hubble", "NASA, ESA and the Hubble Heritage (STScI/AURA)-ESA/Hubble Collaboration. Acknowledgement: Davide De Martin and Robert Gendler", 1],
    ["potm2408a", "https://esawebb.org/images/potm2408a/", "Peeking into Perseus", "Webb", "ESA/Webb, NASA & CSA, A. Scholz, K. Muzic, A. Langeveld, R. Jayawardhana", 1],
    ["heic0416a", "https://esahubble.org/images/heic0416a/", "Symphony of colours in the Tarantula", "Hubble", "ESA/NASA, ESO and Danny LaCrue", 1],
    ["weic2608a", "https://esawebb.org/images/weic2608a/", "Star-forming regions in M51", "Webb", "ESA/Webb, NASA & CSA, A. Pedrini, A. Adamo (Stockholm University) and the FEAST JWST team", 0],
    ["potw2552a", "https://esahubble.org/images/potw2552a/", "N159, Large Magellanic Cloud", "Hubble", "ESA/Hubble & NASA, R. Indebetouw", 0],
    ["weic2212a", "https://esawebb.org/images/weic2212a/", "Tarantula Nebula", "Webb", "NASA, ESA, CSA, and STScI", 1],
    ["heic2011b", "https://esahubble.org/images/heic2011b/", "Butterfly Nebula (NGC 6302)", "Hubble", "NASA, ESA, and J. Kastner (RIT)", 1],
    ["potm2502a", "https://esawebb.org/images/potm2502a/", "A star-forming spiral", "Webb", "ESA/Webb, NASA & CSA, A. Leroy", 1],
    ["heic0910e", "https://esahubble.org/images/heic0910e/", "Carina Nebula", "Hubble", "NASA, ESA and the Hubble SM4 ERO Team", 1],
    ["potm2410a", "https://esawebb.org/images/potm2410a/", "Edge of the Phantom Galaxy", "Webb", "ESA/Webb, NASA & CSA, A. Adamo (Stockholm University) and the FEAST JWST team", 1],
    ["heic1501a", "https://esahubble.org/images/heic1501a/", "Pillars of Creation", "Hubble", "NASA, ESA/Hubble  and the Hubble Heritage Team", 1],
    ["weic2219a", "https://esawebb.org/images/weic2219a/", "Protostar L1527", "Webb", "NASA, ESA, CSA, and STScI, J. DePasquale (STScI)", 1],
    ["heic0601a", "https://esahubble.org/images/heic0601a/", "Orion Nebula", "Hubble", "NASA, ESA, M. Robberto ( Space Telescope Science Institute/ESA) and the Hubble Space Telescope Orion Treasury Project Team", 1],
    ["weic2617a", "https://esawebb.org/images/weic2617a/", "Near the centre of the Milky Way", "Webb", "ESA/Webb, NASA & CSA, F. Peißker, J. Lu, F. Yusef-Zadeh, N. B. Sabha, C. Chan", 1],
    ["potm2605a", "https://esahubble.org/images/potm2605a/", "Messier 88", "Hubble", "ESA/Hubble & NASA, D. Thilker and the MAUVE-HST Team", 1],
    ["weic2519a", "https://esawebb.org/images/weic2519a/", "Stellar jet in Sh2-284", "Webb", "NASA, ESA, CSA, STScI, Y. Cheng (NAOJ), J. DePasquale (STScI)", 1],
    ["potw2519a", "https://esahubble.org/images/potw2519a/", "Candyfloss clouds", "Hubble", "ESA/Hubble & NASA, C. Murray", 1],
    ["opo9941a", "https://esahubble.org/images/opo9941a/", "NGC 2207 and IC 2163", "Hubble", "NASA/ESA and The Hubble Heritage Team (STScI)", 0],
    ["heic2408a", "https://esahubble.org/images/heic2408a/", "Little Dumbbell Nebula (M76)", "Hubble", "NASA, ESA, STScI, A. Pagan (STScI)", 1],
    ["potm2608a", "https://esahubble.org/images/potm2608a/", "Superbubble N44", "Hubble", "ESA/Hubble & NASA, D. Gouliermis", 1],
    ["potw2503a", "https://esahubble.org/images/potw2503a/", "Outskirts of the Tarantula Nebula", "Hubble", "ESA/Hubble & NASA, C. Murray", 1],
    ["heic2502a", "https://esahubble.org/images/heic2502a/", "NGC 346", "Hubble", "ESA/Hubble & NASA, A. Nota, P. Massey, E. Sabbi, C. Murray, M. Zamani (ESA/Hubble)", 1],
    ["heic1206a", "https://esahubble.org/images/heic1206a/", "Panorama of the Tarantula Nebula", "Hubble", "NASA, ESA, ESO, D. Lennon and E. Sabbi (ESA/STScI), J. Anderson, S. E. de Mink, R. van der Marel, T. Sohn, and N. Walborn (STScI), N. Bastian (Excellence Cluster, Munich), L. Bedin (INAF, Padua), E. Bressert (ESO), P. Crowther (Sheffield), A. de Koter (Amsterdam), C. Evans (UKATC/STFC, Edinburgh), A. Herrero (IAC, Tenerife), N. Langer (AifA, Bonn), I. Platais (JHU) and H. Sana (Amsterdam)", 1]
  ];
  var now = new Date();
  var day = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(2026, 0, 1)) / 864e5);
  var pick = /[?&]bg=(\d+)/.exec(location.search);
  var n = IMAGES.length;
  var img = IMAGES[pick ? +pick[1] % n : ((day % n) + n) % n];
  var w = window.innerWidth, px = w * (window.devicePixelRatio || 1);
  var size = w <= 820 ? "s" : px <= 2700 || !img[5] ? "l" : "x";
  document.documentElement.style.setProperty("--bg-img", 'url("/assets/bg/' + img[0] + "-" + size + '.webp")');

  function credit() {
    var main = document.querySelector("main");
    if (!main || document.querySelector(".bg-credit")) return;
    var p = document.createElement("p"), a = document.createElement("a");
    p.className = "bg-credit";
    a.href = img[1];
    a.textContent = img[2];
    p.appendChild(a);
    p.appendChild(document.createTextNode(" · " + img[3]));
    p.appendChild(document.createElement("br"));
    p.appendChild(document.createTextNode("Credit: " + img[4]));
    main.parentNode.insertBefore(p, main.nextSibling);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", credit);
  else credit();
})();
