export type MenuItem = {
  id: string;
  name: string;
  desc?: string;
  price: number;
  priceAlt?: number;
  priceAltLabel?: string;
  category: string;
  featured?: boolean;
  img?: string;
};

export type Category = { id: string; label: string; icon: string; hint?: string };

export const categories: Category[] = [
  { id: 'offers', label: 'العروض', icon: '🔥', hint: 'أقوى عروض قطاميطو' },
  { id: 'savory', label: 'السندوتشات', icon: '🥪', hint: 'اختيار المكونات والباقي علينا' },
  { id: 'mixes', label: 'الميكسات', icon: '🌯', hint: 'وسط / تورتيلا' },
  { id: 'chicken', label: 'الفراخ', icon: '🍗', hint: 'وسط / تورتيلا' },
  { id: 'charcoal', label: 'على الفحم', icon: '♨️', hint: 'مشويات طازجة' },
  { id: 'hawawshi', label: 'الحواشي', icon: '🥙', hint: 'مخبوز طازة' },
  { id: 'burgers', label: 'البرجر', icon: '🍔', hint: 'سماش وبيف' },
  { id: 'addons', label: 'الإضافات', icon: '🍟' },
  { id: 'drinks', label: 'المشروبات', icon: '🥤' },
  { id: 'sweet', label: 'الحلو', icon: '🍫', hint: 'إضافة أي حلو +١٣ جنيه' },
];

export const menu: MenuItem[] = [
  { id: 'of01', name: '٢ ساندوتش', desc: 'كيري بسطرمة · كيري بسطرمة وسوسيس · تركي لانشون · ميكس حادق · كريمة لوتس · صاروخ قطاميطو', price: 33, category: 'offers', featured: true },
  { id: 'of02', name: '٢ بطاطس / فاهيتا لانشون', price: 53, category: 'offers' },
  { id: 'of03', name: '٤ سندوتشات تركي', price: 33, category: 'offers' },
  { id: 'of04', name: '٢ كريمة · اختيار النكهات', price: 43, category: 'offers' },
  { id: 'of05', name: 'كفتة · سجق · بانية · شيش', price: 73, category: 'offers' },
  { id: 'of06', name: '٢ حواشي لحمة · اختيار النكهات', price: 103, category: 'offers' },
  { id: 'of07', name: '٢ حواشي مشروم ميكس', price: 153, category: 'offers' },
  { id: 'of08', name: '٢ سماش + حلو', price: 200, category: 'offers', featured: true },
  { id: 'of09', name: 'دوبل نوم + حلو', price: 193, category: 'offers' },
  { id: 'of10', name: 'دوبل كرنشي مدخن + حلو', price: 153, category: 'offers' },
  { id: 'of11', name: 'جامبو دوبل بيف + حلو', price: 203, category: 'offers' },
  { id: 'of12', name: 'كرانشي نسخين + حلو', price: 113, category: 'offers' },

  { id: 'sv01', name: 'ساندوتش بطاطس', price: 33, category: 'savory' },
  { id: 'sv02', name: 'كيري بسطرمة', price: 23, category: 'savory' },
  { id: 'sv03', name: 'كيري بسطرمة وسوسيس', price: 23, category: 'savory' },
  { id: 'sv04', name: 'تركي', price: 13, category: 'savory' },
  { id: 'sv05', name: 'تركي لانشون', price: 23, category: 'savory' },
  { id: 'sv06', name: 'ميكس حادق', desc: 'تركي · لانشون · روستي مدخن', price: 23, category: 'savory' },
  { id: 'sv07', name: 'فاهيتا لانشون', price: 33, category: 'savory' },
  { id: 'sv08', name: 'تونة', price: 33, category: 'savory' },
  { id: 'sv09', name: 'لحمة بالبصل', price: 63, category: 'savory', featured: true },

  { id: 'mx01', name: 'قطاميطو ميكس', desc: 'بسطرمة · سجق · سوسيس · ميكس جبن', price: 53, priceAlt: 73, priceAltLabel: 'تورتيلا', category: 'mixes', featured: true },
  { id: 'mx02', name: 'ميكسيكان سوسيس', price: 43, priceAlt: 63, priceAltLabel: 'تورتيلا', category: 'mixes' },
  { id: 'mx03', name: 'ميكسيكان سجق', price: 53, priceAlt: 73, priceAltLabel: 'تورتيلا', category: 'mixes' },
  { id: 'mx04', name: 'ميكسيكان فاهيتا فراخ', price: 53, priceAlt: 73, priceAltLabel: 'تورتيلا', category: 'mixes' },
  { id: 'mx05', name: 'ميكسيكان فاهيتا لحمة', price: 73, priceAlt: 93, priceAltLabel: 'تورتيلا', category: 'mixes' },
  { id: 'mx06', name: 'جبنة متبلة جريل', price: 33, priceAlt: 53, priceAltLabel: 'تورتيلا', category: 'mixes' },

  { id: 'ch01', name: 'تشيكن بانيه', price: 43, priceAlt: 63, priceAltLabel: 'تورتيلا', category: 'chicken', featured: true },
  { id: 'ch02', name: 'تشيكن ستريبس', price: 63, priceAlt: 93, priceAltLabel: 'تورتيلا', category: 'chicken', featured: true },
  { id: 'ch03', name: 'تشيكن كرانشي حار', price: 63, priceAlt: 93, priceAltLabel: 'تورتيلا', category: 'chicken' },

  { id: 'ca01', name: 'لحمة', desc: 'مشوية على الفحم', price: 63, category: 'charcoal', featured: true },
  { id: 'ca02', name: 'كفتة', price: 43, category: 'charcoal' },
  { id: 'ca03', name: 'سجق', price: 43, category: 'charcoal' },
  { id: 'ca04', name: 'بانية', price: 43, category: 'charcoal' },
  { id: 'ca05', name: 'شيش', price: 43, category: 'charcoal' },

  { id: 'hw01', name: 'حواشي لحمة', price: 60, category: 'hawawshi', featured: true },
  { id: 'hw02', name: 'حواشي سجق', price: 60, category: 'hawawshi' },
  { id: 'hw03', name: 'حواشي بسطرمة', price: 65, category: 'hawawshi' },
  { id: 'hw04', name: 'حواشي ميكس', desc: 'لحمة · بسطرمة · سجق · ميكس جبن', price: 80, category: 'hawawshi', featured: true },

  { id: 'bu01', name: 'كلاسيك سماش برجر', desc: 'قطعة لحم بقري · صوص خاص · بصل مكرمل', price: 85, category: 'burgers', featured: true },
  { id: 'bu02', name: 'دوبل كريمي مشروم', desc: 'قطعتين لحم بقري · مشروم كراميلايز · صوص شيدر', price: 150, category: 'burgers', featured: true },
  { id: 'bu03', name: 'تريبل بوم', desc: '٣ قطع لحم بقري · صوص خاص · بصل مكرمل', price: 180, category: 'burgers' },
  { id: 'bu04', name: 'جامبو دوبل بيف', desc: 'قطعتين لحم بقري · مشروم كراميلايز', price: 210, category: 'burgers' },
  { id: 'bu05', name: 'كرانشي تشيكن ستريبس', desc: 'دجاج مقرمش · حلقات بصل · صوص كرانشي', price: 90, category: 'burgers' },

  { id: 'ad01', name: 'فرايز وسط', price: 23, category: 'addons' },
  { id: 'ad02', name: 'فرايز كبير', price: 33, category: 'addons' },
  { id: 'ad03', name: 'تشيزي فرايز وسط', price: 33, category: 'addons' },
  { id: 'ad04', name: 'تشيزي فرايز كبير', price: 43, category: 'addons' },

  { id: 'dr01', name: 'مياه صغيرة', price: 12, category: 'drinks' },
  { id: 'dr02', name: 'مياه كبيرة', price: 23, category: 'drinks' },
  { id: 'dr03', name: 'كانز', price: 23, category: 'drinks' },

  { id: 'sw01', name: 'كريمة عسل', price: 20, category: 'sweet' },
  { id: 'sw02', name: 'كريمة حلاوة', price: 20, category: 'sweet' },
  { id: 'sw03', name: 'كريمة مربى', price: 20, category: 'sweet' },
  { id: 'sw04', name: 'كريمة شوكولاتة', price: 20, category: 'sweet' },
  { id: 'sw05', name: 'كريمة لوتس شوكولاتة', price: 25, category: 'sweet' },
  { id: 'sw06', name: 'ميكس حلو', desc: 'كريمة · عسل · مربى · شوكولاتة · سوداني', price: 30, category: 'sweet', featured: true },
  { id: 'sw07', name: 'ميكس حلو أوي', desc: 'كريمة · عسل · مربى · شوكولاتة · أوريو · كيندر · لوتس · سوداني', price: 35, category: 'sweet' },
  { id: 'sw08', name: 'صاروخ قطاميطو', desc: 'كريمة · عسل · مربى · شوكولاتة · أوريو · كيندر · لوتس · بستاشيو · سوداني', price: 50, category: 'sweet', featured: true },
];

export const branchInfo = {
  name: 'قطاميطو',
  nameEn: 'QATAMITO',
  tagline: 'لكل قطمة حكاية',
  taglineEn: 'SANDWICHES & MORE',
  phone: '01276688028',
  phone2: '035480060',
  instagram: '@qatameto',
  instagramUrl: 'https://instagram.com/qatameto',
};

export const heroImages = {
  main: '/assets/WhatsApp-Image-2026-12-07-at-18.14.59.jpeg',
  side: '/assets/WhatsApp-Image-2026-12-07-at-18.14.58.jpeg',
  card: '/assets/WhatsApp-Image-2026-12-07-at-18.14.59-1.jpeg',
  logo: '/assets/WhatsApp-Image-2026-12-07-at-18.14.25.jpeg',
};