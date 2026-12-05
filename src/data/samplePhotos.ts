/**
 * Sample photos showcased in the NeoFilm gallery.
 * Each entry tracks only the image assets, dimensions, and film stock name.
 */

export interface SamplePhoto {
  id: string;
  filename: string;
  src: string;
  thumbSrc: string;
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

const rawSamplePhotos: Omit<SamplePhoto, 'src' | 'thumbSrc'>[] = [
  // Featured new sample photos (interleaved across film stocks for balanced masonry rhythm)
  {
    id: 'sample-400d-1721',
    filename: 'sample-400d-img-1721.jpg',
    filmProfile: 'Vision Cinema 400D',
    width: 1000,
    height: 667,
    alt: 'Sample photo processed with Vision Cinema 400D in NeoFilm',
  },
  {
    id: 'sample-c800t-1592',
    filename: 'sample-c800t-img-1592.jpg',
    filmProfile: 'Neon Cine 800T',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Neon Cine 800T in NeoFilm',
  },
  {
    id: 'sample-kgold-0464',
    filename: 'sample-kgold-img-0464.jpg',
    filmProfile: 'Golden Gold 200',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with Golden Gold 200 in NeoFilm',
  },
  {
    id: 'sample-k64-2687',
    filename: 'sample-k64-img-2687.jpg',
    filmProfile: "Kodachrome '64",
    width: 1000,
    height: 750,
    alt: "Sample photo processed with Kodachrome '64 in NeoFilm",
  },
  {
    id: 'sample-vchrome-0732',
    filename: 'sample-vchrome-img-0732.jpg',
    filmProfile: 'Vintage Chrome 200',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Vintage Chrome 200 in NeoFilm',
  },
  {
    id: 'sample-csun-1902',
    filename: 'sample-csun-img-1902.jpg',
    filmProfile: 'Creamsicle Sun 160',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Creamsicle Sun 160 in NeoFilm',
  },
  {
    id: 'sample-c800t-1618',
    filename: 'sample-c800t-img-1618.jpg',
    filmProfile: 'Neon Cine 800T',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with Neon Cine 800T in NeoFilm',
  },
  {
    id: 'sample-400d-1726',
    filename: 'sample-400d-img-1726.jpg',
    filmProfile: 'Vision Cinema 400D',
    width: 1000,
    height: 667,
    alt: 'Sample photo processed with Vision Cinema 400D in NeoFilm',
  },
  {
    id: 'sample-kgold-0430',
    filename: 'sample-kgold-img-0430.jpg',
    filmProfile: 'Golden Gold 200',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Golden Gold 200 in NeoFilm',
  },
  {
    id: 'sample-k64-2688',
    filename: 'sample-k64-img-2688.jpg',
    filmProfile: "Kodachrome '64",
    width: 1000,
    height: 750,
    alt: "Sample photo processed with Kodachrome '64 in NeoFilm",
  },
  {
    id: 'sample-400d-1739',
    filename: 'sample-400d-img-1739.jpg',
    filmProfile: 'Vision Cinema 400D',
    width: 1000,
    height: 667,
    alt: 'Sample photo processed with Vision Cinema 400D in NeoFilm',
  },
  {
    id: 'sample-c800t-1593',
    filename: 'sample-c800t-img-1593.jpg',
    filmProfile: 'Neon Cine 800T',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Neon Cine 800T in NeoFilm',
  },
  {
    id: 'sample-vchrome-0734',
    filename: 'sample-vchrome-img-0734.jpg',
    filmProfile: 'Vintage Chrome 200',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Vintage Chrome 200 in NeoFilm',
  },
  {
    id: 'sample-kgold-0500',
    filename: 'sample-kgold-img-0500.jpg',
    filmProfile: 'Golden Gold 200',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Golden Gold 200 in NeoFilm',
  },
  {
    id: 'sample-k64-2694',
    filename: 'sample-k64-img-2694.jpg',
    filmProfile: "Kodachrome '64",
    width: 1000,
    height: 750,
    alt: "Sample photo processed with Kodachrome '64 in NeoFilm",
  },
  {
    id: 'sample-csun-1932',
    filename: 'sample-csun-img-1932.jpg',
    filmProfile: 'Creamsicle Sun 160',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Creamsicle Sun 160 in NeoFilm',
  },
  {
    id: 'sample-400d-1749',
    filename: 'sample-400d-img-1749.jpg',
    filmProfile: 'Vision Cinema 400D',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Vision Cinema 400D in NeoFilm',
  },
  {
    id: 'sample-c800t-1616',
    filename: 'sample-c800t-img-1616.jpg',
    filmProfile: 'Neon Cine 800T',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Neon Cine 800T in NeoFilm',
  },
  {
    id: 'sample-kgold-2015',
    filename: 'sample-kgold-img-2015.jpg',
    filmProfile: 'Golden Gold 200',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Golden Gold 200 in NeoFilm',
  },
  {
    id: 'sample-k64-2700',
    filename: 'sample-k64-img-2700.jpg',
    filmProfile: "Kodachrome '64",
    width: 1000,
    height: 750,
    alt: "Sample photo processed with Kodachrome '64 in NeoFilm",
  },
  {
    id: 'sample-400d-1750',
    filename: 'sample-400d-img-1750.jpg',
    filmProfile: 'Vision Cinema 400D',
    width: 1000,
    height: 667,
    alt: 'Sample photo processed with Vision Cinema 400D in NeoFilm',
  },

  // Existing gallery archive
  {
    id: 'photo-01',
    filename: 'NeoFilm_Darkroom_1787890794498.jpg',
    filmProfile: 'Amber Transit 200',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Amber Transit 200 in NeoFilm',
  },
  {
    id: 'photo-02',
    filename: 'NeoFilm_Darkroom_1787969333237.jpg',
    filmProfile: 'Amber Transit 200',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Amber Transit 200 in NeoFilm',
  },
  {
    id: 'photo-bridge-walkway',
    filename: 'NeoFilm_Darkroom_1787969420851.jpg',
    filmProfile: 'Superia 400',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Superia 400 in NeoFilm',
  },
  {
    id: 'photo-03',
    filename: 'NeoFilm_Darkroom_1788021346497.jpg',
    filmProfile: 'Vista Color 200',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with Vista Color 200 in NeoFilm',
  },
  {
    id: 'photo-04',
    filename: 'NeoFilm_Darkroom_1788072227833.jpg',
    filmProfile: 'Superia 400',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with Superia 400 in NeoFilm',
  },
  {
    id: 'photo-05',
    filename: 'NeoFilm_Darkroom_1788072601960.jpg',
    filmProfile: 'Superia 400',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with Superia 400 in NeoFilm',
  },
  {
    id: 'photo-06',
    filename: 'NeoFilm_Darkroom_1788135382499.jpg',
    filmProfile: 'Superia 400',
    width: 1000,
    height: 562,
    alt: 'Sample photo processed with Superia 400 in NeoFilm',
  },
  {
    id: 'photo-07',
    filename: 'NeoFilm_Darkroom_1788135385894.jpg',
    filmProfile: 'Superia 400',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Superia 400 in NeoFilm',
  },
  {
    id: 'photo-08',
    filename: 'NeoFilm_Darkroom_1788135388894.jpg',
    filmProfile: 'Superia 400',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Superia 400 in NeoFilm',
  },
  {
    id: 'photo-09',
    filename: 'NeoFilm_Darkroom_1788179886361.jpg',
    filmProfile: 'Instant Memory 600',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with Instant Memory 600 in NeoFilm',
  },
  {
    id: 'photo-10',
    filename: 'NeoFilm_Darkroom_1788248014013.jpg',
    filmProfile: 'Instant Memory 600',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with Instant Memory 600 in NeoFilm',
  },
  {
    id: 'photo-11',
    filename: 'NeoFilm_Darkroom_1788248016729.jpg',
    filmProfile: 'Instant Memory 600',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with Instant Memory 600 in NeoFilm',
  },
  {
    id: 'photo-12',
    filename: 'NeoFilm_Darkroom_1788248036428.jpg',
    filmProfile: 'Instant Memory 600',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with Instant Memory 600 in NeoFilm',
  },
  {
    id: 'photo-13',
    filename: 'NeoFilm_Darkroom_1788248113618.jpg',
    filmProfile: 'Superia 400',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Superia 400 in NeoFilm',
  },
  {
    id: 'photo-14',
    filename: 'NeoFilm_Darkroom_1788248135848.jpg',
    filmProfile: 'Superia 400',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with Superia 400 in NeoFilm',
  },
  {
    id: 'photo-15',
    filename: 'NeoFilm_Darkroom_1788408669899.jpg',
    filmProfile: 'Superia 400',
    width: 1000,
    height: 428,
    alt: 'Sample photo processed with Superia 400 in NeoFilm',
  },
  {
    id: 'photo-16',
    filename: 'NeoFilm_Darkroom_1788447378565.jpg',
    filmProfile: 'Portra Warm 400',
    width: 1000,
    height: 429,
    alt: 'Sample photo processed with Portra Warm 400 in NeoFilm',
  },
  {
    id: 'photo-17',
    filename: 'NeoFilm_Darkroom_1788480782188.jpg',
    filmProfile: 'Superia 400',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with Superia 400 in NeoFilm',
  },
  {
    id: 'photo-chinatown-market',
    filename: 'NeoFilm_Darkroom_1789347946075.jpg',
    filmProfile: 'FX Daily 400',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with FX Daily 400 in NeoFilm',
  },
  {
    id: 'photo-18',
    filename: 'NeoFilm_Darkroom_1789956477222.jpg',
    filmProfile: 'FX Daily 400',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with FX Daily 400 in NeoFilm',
  },
  {
    id: 'photo-19',
    filename: 'NeoFilm_Darkroom_1789977655709.jpg',
    filmProfile: 'Kodachrome 25',
    width: 1000,
    height: 750,
    alt: 'Sample photo processed with Kodachrome 25 in NeoFilm',
  },
  {
    id: 'photo-20',
    filename: 'NeoFilm_Export_1789098740585.jpg',
    filmProfile: 'Creamsicle Sun 160',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with Creamsicle Sun 160 in NeoFilm',
  },
  {
    id: 'photo-21',
    filename: 'NeoFilm_Export_1789098742791.jpg',
    filmProfile: 'Creamsicle Sun 160',
    width: 800,
    height: 1000,
    alt: 'Sample photo processed with Creamsicle Sun 160 in NeoFilm',
  },
  {
    id: 'photo-22',
    filename: 'NeoFilm_Export_1789098743781.jpg',
    filmProfile: 'Creamsicle Sun 160',
    width: 800,
    height: 1000,
    alt: 'Sample photo processed with Creamsicle Sun 160 in NeoFilm',
  },
  {
    id: 'photo-23',
    filename: 'NeoFilm_Export_1789347779023.jpg',
    filmProfile: 'FX Daily 400',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with FX Daily 400 in NeoFilm',
  },
  {
    id: 'photo-24',
    filename: 'NeoFilm_Export_1789347780770.jpg',
    filmProfile: 'FX Daily 400',
    width: 750,
    height: 1000,
    alt: 'Sample photo processed with FX Daily 400 in NeoFilm',
  },
];

export const samplePhotos: SamplePhoto[] = rawSamplePhotos.map((photo) => ({
  ...photo,
  src: `/images/photos/${photo.filename}`,
  thumbSrc: `/images/photos/thumbs/${photo.filename.replace(/\.[^.]+$/, '')}.webp`,
}));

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
