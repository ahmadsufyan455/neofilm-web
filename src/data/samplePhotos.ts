/**
 * Sample photos showcased in the NeoFilm gallery.
 * Each entry tracks image assets (full, 1000w, and 600w WebP), dimensions,
 * film stock name, and scene-accurate alt text for accessibility & Image Search.
 */

export interface SamplePhoto {
  id: string;
  filename: string;
  src: string;
  thumbSrc: string;
  thumbSrc600: string;
  filmProfile: string;
  width: number;
  height: number;
  alt: string;
}

export interface FilmStockFilter {
  id: string;
  label: string;
  count: number;
}

const rawSamplePhotos: Omit<SamplePhoto, 'src' | 'thumbSrc' | 'thumbSrc600'>[] = [
  // Featured sample photos (interleaved across film stocks for balanced masonry rhythm)
  {
    id: 'sample-400d-1721',
    filename: 'sample-400d-img-1721.jpg',
    filmProfile: 'Vision Cinema 400D',
    width: 1000,
    height: 667,
    alt: 'North Bridge Rd street sign and tree-lined urban intersection in Singapore graded with NeoFilm Vision Cinema 400D',
  },
  {
    id: 'sample-c800t-1592',
    filename: 'sample-c800t-img-1592.jpg',
    filmProfile: 'Neon Cine 800T',
    width: 1000,
    height: 750,
    alt: 'Illuminated waterfront pavilion and neon reflections at Marina Bay Singapore at night with red halation in NeoFilm Neon Cine 800T',
  },
  {
    id: 'sample-kgold-0464',
    filename: 'sample-kgold-img-0464.jpg',
    filmProfile: 'Golden Gold 200',
    width: 750,
    height: 1000,
    alt: 'Street sign and cyclists gathered at Nol Kilometer Yogyakarta in warm daylight graded with NeoFilm Golden Gold 200',
  },
  {
    id: 'sample-k64-2687',
    filename: 'sample-k64-img-2687.jpg',
    filmProfile: "Kodachrome '64",
    width: 1000,
    height: 750,
    alt: "Panoramic view of Pertamina Mandalika International Circuit racetrack and coastal hills in Lombok graded with NeoFilm Kodachrome '64",
  },
  {
    id: 'sample-vchrome-0732',
    filename: 'sample-vchrome-img-0732.jpg',
    filmProfile: 'Vintage Chrome 200',
    width: 1000,
    height: 750,
    alt: 'Orange and blue lakeside camping tents along a misty morning walkway graded with NeoFilm Vintage Chrome 200',
  },
  {
    id: 'sample-csun-1902',
    filename: 'sample-csun-img-1902.jpg',
    filmProfile: 'Creamsicle Sun 160',
    width: 1000,
    height: 750,
    alt: 'Coastal rock formations and rolling ocean waves framed from a rocky sea cave overhang graded with NeoFilm Creamsicle Sun 160',
  },
  {
    id: 'sample-c800t-1618',
    filename: 'sample-c800t-img-1618.jpg',
    filmProfile: 'Neon Cine 800T',
    width: 750,
    height: 1000,
    alt: 'Glowing Supertree Grove canopy and Marina Bay Sands towers illuminated at night in NeoFilm Neon Cine 800T',
  },
  {
    id: 'sample-400d-1726',
    filename: 'sample-400d-img-1726.jpg',
    filmProfile: 'Vision Cinema 400D',
    width: 1000,
    height: 667,
    alt: 'Heritage street signpost for CHIJMES Hall and Caldwell House under a leafy canopy in Singapore graded with NeoFilm Vision Cinema 400D',
  },
  {
    id: 'sample-kgold-0430',
    filename: 'sample-kgold-img-0430.jpg',
    filmProfile: 'Golden Gold 200',
    width: 1000,
    height: 750,
    alt: 'Cyclist riding along a sunlit tree-lined avenue in Yogyakarta graded with NeoFilm Golden Gold 200',
  },
  {
    id: 'sample-k64-2688',
    filename: 'sample-k64-img-2688.jpg',
    filmProfile: "Kodachrome '64",
    width: 1000,
    height: 750,
    alt: "Calm turquoise tropical bay with coastal volcanic rocks and distant hills in Lombok graded with NeoFilm Kodachrome '64",
  },
  {
    id: 'sample-400d-1739',
    filename: 'sample-400d-img-1739.jpg',
    filmProfile: 'Vision Cinema 400D',
    width: 1000,
    height: 667,
    alt: 'Sprawling green rain tree foliage framing a white colonial facade in Singapore graded with NeoFilm Vision Cinema 400D',
  },
  {
    id: 'sample-c800t-1593',
    filename: 'sample-c800t-img-1593.jpg',
    filmProfile: 'Neon Cine 800T',
    width: 1000,
    height: 750,
    alt: 'Marina Bay Sands hotel towers glowing at night in electric purple and amber halation graded with NeoFilm Neon Cine 800T',
  },
  {
    id: 'sample-vchrome-0734',
    filename: 'sample-vchrome-img-0734.jpg',
    filmProfile: 'Vintage Chrome 200',
    width: 1000,
    height: 750,
    alt: 'Misty mountain lake reflecting lakeside geometric resort chalets in cool morning fog graded with NeoFilm Vintage Chrome 200',
  },
  {
    id: 'sample-kgold-0500',
    filename: 'sample-kgold-img-0500.jpg',
    filmProfile: 'Golden Gold 200',
    width: 1000,
    height: 750,
    alt: 'Motion-panned motorized pedicab cruising through a lively Yogyakarta street graded with NeoFilm Golden Gold 200',
  },
  {
    id: 'sample-k64-2694',
    filename: 'sample-k64-img-2694.jpg',
    filmProfile: "Kodachrome '64",
    width: 1000,
    height: 750,
    alt: "Rocky tidal shoreline looking across a white-sand tropical beach and coastal hills graded with NeoFilm Kodachrome '64",
  },
  {
    id: 'sample-csun-1932',
    filename: 'sample-csun-img-1932.jpg',
    filmProfile: 'Creamsicle Sun 160',
    width: 1000,
    height: 750,
    alt: 'Sunlit sandy beach and shallow reef tide pools along a tropical cove graded with NeoFilm Creamsicle Sun 160',
  },
  {
    id: 'sample-400d-1749',
    filename: 'sample-400d-img-1749.jpg',
    filmProfile: 'Vision Cinema 400D',
    width: 1000,
    height: 750,
    alt: 'Marina Bay Sands skyline framed above a classic heritage bridge and streetlamps in Singapore graded with NeoFilm Vision Cinema 400D',
  },
  {
    id: 'sample-c800t-1616',
    filename: 'sample-c800t-img-1616.jpg',
    filmProfile: 'Neon Cine 800T',
    width: 1000,
    height: 750,
    alt: 'Glowing waterfront glass pavilion sphere and downtown Singapore skyline reflected on dark water graded with NeoFilm Neon Cine 800T',
  },
  {
    id: 'sample-kgold-2015',
    filename: 'sample-kgold-img-2015.jpg',
    filmProfile: 'Golden Gold 200',
    width: 1000,
    height: 750,
    alt: 'Pedestrians crossing in front of the historic BNI heritage building at Yogyakarta city square graded with NeoFilm Golden Gold 200',
  },
  {
    id: 'sample-k64-2700',
    filename: 'sample-k64-img-2700.jpg',
    filmProfile: "Kodachrome '64",
    width: 1000,
    height: 750,
    alt: "Dark volcanic shoreline boulders framing a bright crescent beach and palm-lined hills graded with NeoFilm Kodachrome '64",
  },
  {
    id: 'sample-400d-1750',
    filename: 'sample-400d-img-1750.jpg',
    filmProfile: 'Vision Cinema 400D',
    width: 1000,
    height: 667,
    alt: 'Traditional river cruise boats sailing along the Singapore River past Clarke Quay shophouses graded with NeoFilm Vision Cinema 400D',
  },

  // Existing gallery archive
  {
    id: 'photo-01',
    filename: 'NeoFilm_Darkroom_1787890794498.jpg',
    filmProfile: 'Amber Transit 200',
    width: 1000,
    height: 750,
    alt: 'White hatchback and motorcyclist passing along an open countryside highway under clear skies graded with NeoFilm Amber Transit 200',
  },
  {
    id: 'photo-02',
    filename: 'NeoFilm_Darkroom_1787969333237.jpg',
    filmProfile: 'Amber Transit 200',
    width: 1000,
    height: 750,
    alt: 'Cable-stayed suspension bridge pylon and steel walkway railing in golden afternoon light graded with NeoFilm Amber Transit 200',
  },
  {
    id: 'photo-bridge-walkway',
    filename: 'NeoFilm_Darkroom_1787969420851.jpg',
    filmProfile: 'Superia 400',
    width: 1000,
    height: 750,
    alt: 'Long pedestrian bridge walkway overlooking calm sea water under a wide blue sky graded with NeoFilm Superia 400',
  },
  {
    id: 'photo-03',
    filename: 'NeoFilm_Darkroom_1788021346497.jpg',
    filmProfile: 'Vista Color 200',
    width: 750,
    height: 1000,
    alt: 'Warm beige colonial heritage facade against a vivid clear blue sky graded with NeoFilm Vista Color 200',
  },
  {
    id: 'photo-04',
    filename: 'NeoFilm_Darkroom_1788072227833.jpg',
    filmProfile: 'Superia 400',
    width: 750,
    height: 1000,
    alt: 'Suramadu Bridge pylon and diagonal stay cables rising against soft clouds graded with NeoFilm Superia 400',
  },
  {
    id: 'photo-05',
    filename: 'NeoFilm_Darkroom_1788072601960.jpg',
    filmProfile: 'Superia 400',
    width: 750,
    height: 1000,
    alt: 'Red-hulled harbor tugboat cruising through turquoise port waters with shipping cranes behind graded with NeoFilm Superia 400',
  },
  {
    id: 'photo-06',
    filename: 'NeoFilm_Darkroom_1788135382499.jpg',
    filmProfile: 'Superia 400',
    width: 1000,
    height: 562,
    alt: 'Blue upper deck of a sea ferry sailing across calm coastal waters toward distant islands graded with NeoFilm Superia 400',
  },
  {
    id: 'photo-07',
    filename: 'NeoFilm_Darkroom_1788135385894.jpg',
    filmProfile: 'Superia 400',
    width: 1000,
    height: 750,
    alt: 'Open passenger ferry bow deck with white railings and deck lamps overlooking the ocean horizon graded with NeoFilm Superia 400',
  },
  {
    id: 'photo-08',
    filename: 'NeoFilm_Darkroom_1788135388894.jpg',
    filmProfile: 'Superia 400',
    width: 1000,
    height: 750,
    alt: 'Foaming white ship wake trailing behind a passenger ferry across deep teal ocean water graded with NeoFilm Superia 400',
  },
  {
    id: 'photo-09',
    filename: 'NeoFilm_Darkroom_1788179886361.jpg',
    filmProfile: 'Instant Memory 600',
    width: 750,
    height: 1000,
    alt: 'Calm coastal estuary mirroring overhanging mangrove branches in soft golden-hour light graded with NeoFilm Instant Memory 600',
  },
  {
    id: 'photo-10',
    filename: 'NeoFilm_Darkroom_1788248014013.jpg',
    filmProfile: 'Instant Memory 600',
    width: 750,
    height: 1000,
    alt: 'Silhouetted tropical palm trees and weathered branches against an overcast vintage sky graded with NeoFilm Instant Memory 600',
  },
  {
    id: 'photo-11',
    filename: 'NeoFilm_Darkroom_1788248016729.jpg',
    filmProfile: 'Instant Memory 600',
    width: 750,
    height: 1000,
    alt: 'Elevated panorama overlooking dense green coastal mangroves stretching toward the sea horizon graded with NeoFilm Instant Memory 600',
  },
  {
    id: 'photo-12',
    filename: 'NeoFilm_Darkroom_1788248036428.jpg',
    filmProfile: 'Instant Memory 600',
    width: 750,
    height: 1000,
    alt: 'Golden-orange sunset clouds reflected in a tranquil tropical lagoon framed by dark silhouettes graded with NeoFilm Instant Memory 600',
  },
  {
    id: 'photo-13',
    filename: 'NeoFilm_Darkroom_1788248113618.jpg',
    filmProfile: 'Superia 400',
    width: 1000,
    height: 750,
    alt: 'Fleet of passenger ferries anchored across deep blue strait waters with mountain islands behind graded with NeoFilm Superia 400',
  },
  {
    id: 'photo-14',
    filename: 'NeoFilm_Darkroom_1788248135848.jpg',
    filmProfile: 'Superia 400',
    width: 750,
    height: 1000,
    alt: 'Distant white ferries crossing a misty tropical strait under soft afternoon clouds graded with NeoFilm Superia 400',
  },
  {
    id: 'photo-15',
    filename: 'NeoFilm_Darkroom_1788408669899.jpg',
    filmProfile: 'Superia 400',
    width: 1000,
    height: 428,
    alt: 'Wide-angle hilltop panorama overlooking Mandalika racing circuit curves and coastal terrain graded with NeoFilm Superia 400',
  },
  {
    id: 'photo-16',
    filename: 'NeoFilm_Darkroom_1788447378565.jpg',
    filmProfile: 'Portra Warm 400',
    width: 1000,
    height: 429,
    alt: 'Curved coastal entrance monument and tall palm trees along a sunny roadside boulevard graded with NeoFilm Portra Warm 400',
  },
  {
    id: 'photo-17',
    filename: 'NeoFilm_Darkroom_1788480782188.jpg',
    filmProfile: 'Superia 400',
    width: 750,
    height: 1000,
    alt: 'White-sand tropical bay, turquoise shallows, and coastal headland framed by shoreline branches graded with NeoFilm Superia 400',
  },
  {
    id: 'photo-chinatown-market',
    filename: 'NeoFilm_Darkroom_1789347946075.jpg',
    filmProfile: 'FX Daily 400',
    width: 750,
    height: 1000,
    alt: 'Historic Singapore Chinatown shophouse balconies and bustling pedestrian market street graded with NeoFilm FX Daily 400',
  },
  {
    id: 'photo-18',
    filename: 'NeoFilm_Darkroom_1789956477222.jpg',
    filmProfile: 'FX Daily 400',
    width: 750,
    height: 1000,
    alt: 'River Valley Rd green street sign beneath a dense roadside tree and modern glass buildings in Singapore graded with NeoFilm FX Daily 400',
  },
  {
    id: 'photo-19',
    filename: 'NeoFilm_Darkroom_1789977655709.jpg',
    filmProfile: 'Kodachrome 25',
    width: 1000,
    height: 750,
    alt: 'Sunlit red-brick seaside promenade lined with coconut palms and parked bicycles beside ocean waves graded with NeoFilm Kodachrome 25',
  },
  {
    id: 'photo-20',
    filename: 'NeoFilm_Export_1789098740585.jpg',
    filmProfile: 'Creamsicle Sun 160',
    width: 750,
    height: 1000,
    alt: 'Minimalist architectural close-up of symmetrical multi-pane white colonial windows graded with NeoFilm Creamsicle Sun 160',
  },
  {
    id: 'photo-21',
    filename: 'NeoFilm_Export_1789098742791.jpg',
    filmProfile: 'Creamsicle Sun 160',
    width: 800,
    height: 1000,
    alt: 'National Gallery Singapore stone entrance monolith bathed in soft warm daylight graded with NeoFilm Creamsicle Sun 160',
  },
  {
    id: 'photo-22',
    filename: 'NeoFilm_Export_1789098743781.jpg',
    filmProfile: 'Creamsicle Sun 160',
    width: 800,
    height: 1000,
    alt: 'Pastel view of Marina Bay Sands behind a classic Singapore river bridge and ornate streetlamps graded with NeoFilm Creamsicle Sun 160',
  },
  {
    id: 'photo-23',
    filename: 'NeoFilm_Export_1789347779023.jpg',
    filmProfile: 'FX Daily 400',
    width: 750,
    height: 1000,
    alt: 'Colorful yellow and pink heritage shophouses lining a narrow Chinatown lane in Singapore graded with NeoFilm FX Daily 400',
  },
  {
    id: 'photo-24',
    filename: 'NeoFilm_Export_1789347780770.jpg',
    filmProfile: 'FX Daily 400',
    width: 750,
    height: 1000,
    alt: 'Vintage red-and-white Chinatown landmark building facade against an overcast sky graded with NeoFilm FX Daily 400',
  },
];

export const samplePhotos: SamplePhoto[] = rawSamplePhotos.map((photo) => {
  const baseName = photo.filename.replace(/\.[^.]+$/, '');
  return {
    ...photo,
    src: `/images/photos/${photo.filename}`,
    thumbSrc: `/images/photos/thumbs/${baseName}.webp`,
    thumbSrc600: `/images/photos/thumbs/${baseName}-600w.webp`,
  };
});

const stockCounts = new Map<string, number>();
for (const photo of samplePhotos) {
  stockCounts.set(photo.filmProfile, (stockCounts.get(photo.filmProfile) ?? 0) + 1);
}

export const filmStockFilters: FilmStockFilter[] = [
  { id: 'all', label: 'All Stocks', count: samplePhotos.length },
  ...Array.from(stockCounts.entries()).map(([stock, count]) => ({
    id: stock,
    label: stock,
    count,
  })),
];
