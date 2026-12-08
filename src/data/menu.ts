export type MenuItem = {
  id: string;
  name: string;
  desc?: string;
  price: number;
  priceAlt?: number;
  priceAltLabel?: string;
  category: string;
  featured?: boolean;
};

export type Category = {
  id: string;
  label: string;
  icon: string;
  hint?: string;
};

export const categories: Category[] = [
  { id: 'offers', label: 'العروض', icon: '🔥', hint: 'أقوى عروض قطاميطو' },
  { id: 'sandwiches', label: 'السندوتشات', icon: '🥪', hint: 'اختر المكونات اللي بتحبها' },
  { id: 'mixes', label: 'الميكسات', icon: '🌯', hint: 'وسط · تورتيلا' },
  { id: 'chicken', label: 'سندوتشات الفراخ', icon: '🍗', hint: 'وسط · تورتيلا' },
  { id: 'charcoal', label: 'على الفحم', icon: '🔥', hint: 'لحمة · كفتة · سجق · بانيه · شيش' },
  { id: 'burgers', label: 'البرجر', icon: '🍔', hint: 'سماش · مشروم · كرانشي' },
  { id: 'addons', label: 'الإضافات', icon: '🍟', hint: 'فرايز · تشيزي فرايز' },
  { id: 'drinks', label: 'المشروبات', icon: '🥤', hint: 'مياه · كانز' },
  { id: 'sweet', label: 'الحلو', icon: '🍫', hint: 'كريمات · صاروخ قطاميطو' },
];

export const menu: MenuItem[] = [
  // ===== OFFERS =====
  { id: 'of01', name: '٢ ساندوتش تركي', desc: 'تركي بسطرمة · كيري بسطرمة وسوسيس · تركي لانشون · ميكس حادق · قطاميطو كريمة لوتس شوكولاتة', price: 33, category: 'offers', featured: true },
  { id: 'of02', name: '٢ بطاطس / فاهيتا لانشون', price: 53, category: 'offers', featured: true },
  { id: 'of03', name: '٤ سندوتشات تركي', price: 33, category: 'offers' },
  { id: 'of04', name: '٢ كريمة • اختيار النكهات', price: 43, category: 'offers' },
  { id: 'of05', name: 'كفتة · سجق · بانية · شيش', price: 73, category: 'offers', featured: true },
  { id: 'of06', name: '٢ حواشي لحمة • اختيار النكهات', price: 103, category: 'offers' },
  { id: 'of07', name: '٢ حواشي مشروم ميكس', price: 153, category: 'offers' },
  { id: 'of08', name: '٢ سماش + حلو', price: 200, category: 'offers', featured: true },
  { id: 'of09', name: 'دوبل نوم + حلو', price: 193, category: 'offers' },
  { id: 'of10', name: 'دوبل كرنشي مدخن + حلو', price: 153, category: 'offers' },
  { id: 'of11', name: 'جامبو دوبل بيف + حلو', price: 203, category: 'offers' },
  { id: 'of12', name: 'كرانشي نسخين + حلو', price: 113, category: 'offers' },

  // ===== SANDWICHES =====
  { id: 'sa01', name: 'ساندوتش بطاطس', price: 33, category: 'sandwiches' },
  { id: 'sa02', name: 'كيري بسطرمة', price: 23, category: 'sandwiches' },
  { id: 'sa03', name: 'كيري بسطرمة وسوسيس', price: 23, category: 'sandwiches' },
  { id: 'sa04', name: 'تركي', price: 13, category: 'sandwiches' },
  { id: 'sa05', name: 'تركي لانشون', price: 23, category: 'sandwiches' },
  { id: 'sa06', name: 'ميكس حادق', desc: 'تركي · لانشون · روستي مدخن', price: 23, category: 'sandwiches' },
  { id: 'sa07', name: 'فاهيتا لانشون', price: 33, category: 'sandwiches' },
  { id: 'sa08', name: 'تونة', price: 33, category: 'sandwiches' },
  { id: 'sa09', name: 'لحمة بالبصل', price: 63, category: 'sandwiches', featured: true },

  // ===== MIXES =====
  { id: 'mx01', name: 'قطاميطو ميكس', desc: 'بسطرمة · سجق · سوسيس · ميكس جبن', price: 53, priceAlt: 73, priceAltLabel: 'تورتيلا', category: 'mixes', featured: true },
  { id: 'mx02', name: 'ميكسيكان سوسيس', price: 43, priceAlt: 63, priceAltLabel: 'تورتيلا', category: 'mixes' },
  { id: 'mx03', name: 'ميكسيكان سجق', price: 53, priceAlt: 73, priceAltLabel: 'تورتيلا', category: 'mixes' },
  { id: 'mx04', name: 'ميكسيكان فاهيتا فراخ', price: 53, priceAlt: 73, priceAltLabel: 'تورتيلا', category: 'mixes' },
  { id: 'mx05', name: 'ميكسيكان فاهيتا لحمة', price: 73, priceAlt: 93, priceAltLabel: 'تورتيلا', category: 'mixes' },
  { id: 'mx06', name: 'جبنة متبلة جريل', price: 33, priceAlt: 53, priceAltLabel: 'تورتيلا', category: 'mixes' },

  // ===== CHICKEN =====
  { id: 'ch01', name: 'تشيكن بانيه', price: 43, priceAlt: 63, priceAltLabel: 'تورتيلا', category: 'chicken', featured: true },
  { id: 'ch02', name: 'تشيكن ستريبس', price: 63, priceAlt: 93, priceAltLabel: 'تورتيلا', category: 'chicken', featured: true },
  { id: 'ch03', name: 'تشيكن كرنشي حار', price: 63, priceAlt: 93, priceAltLabel: 'تورتيلا', category: 'chicken' },

  // ===== CHARCOAL =====
  { id: 'ca01', name: 'لحمة مشوية على الفحم', price: 63, category: 'charcoal', featured: true },
  { id: 'ca02', name: 'كفتة', price: 43, category: 'charcoal' },
  { id: 'ca03', name: 'سجق', price: 43, category: 'charcoal' },
  { id: 'ca04', name: 'بانيه', price: 43, category: 'charcoal' },
  { id: 'ca05', name: 'شيش', price: 43, category: 'charcoal' },
  { id: 'ca06', name: 'حواشي لحمة', price: 63, category: 'charcoal' },
  { id: 'ca07', name: 'حواشي سجق', price: 63, category: 'charcoal' },
  { id: 'ca08', name: 'حواشي بسطرمة', price: 63, category: 'charcoal' },
  { id: 'ca09', name: 'حواشي ميكس', desc: 'لحمة · بسطرمة · سجق · ميكس جبن', price: 63, category: 'charcoal', featured: true },

  // ===== BURGERS =====
  { id: 'bu01', name: 'كلاسيك سماش برجر', desc: '٢٥٠ جم لحم بقري مشوي · جبنة شيدر · صوص سماش', price: 85, category: 'burgers', featured: true },
  { id: 'bu02', name: 'دوبل كريمي مشروم', desc: '٢٥٠ جم لحم بقري · مشروم مقلي كراميلايز', price: 150, category: 'burgers', featured: true },
  { id: 'bu03', name: 'جامبو تشيكن كرانشي', desc: '٢٥٠ جم دجاج مقرمش · جبنة شيدر · صوص حار', price: 90, category: 'burgers' },
  { id: 'bu04', name: 'تريبل بوم', desc: '٣ قطع لحم بقري ١٨٠ جم · جبنة شيدر · صوص مميز', price: 180, category: 'burgers' },
  { id: 'bu05', name: 'جامبو تشيكن بيف', desc: '٢٠٠ جم لحم بقري مشوي · جبنة شيدر', price: 210, category: 'burgers' },
  { id: 'bu06', name: 'تشيكن ستريبس', desc: '٣ قطع دجاج مقرمش · بطاطس', price: 90, category: 'burgers' },

  // ===== ADDONS =====
  { id: 'ad01', name: 'فرايز وسط', price: 23, category: 'addons' },
  { id: 'ad02', name: 'فرايز كبير', price: 33, category: 'addons' },
  { id: 'ad03', name: 'تشيزي فرايز وسط', price: 33, category: 'addons' },
  { id: 'ad04', name: 'تشيزي فرايز كبير', price: 45, category: 'addons' },

  // ===== DRINKS =====
  { id: 'dr01', name: 'مياه صغيرة', price: 12, category: 'drinks' },
  { id: 'dr02', name: 'مياه كبيرة', price: 17, category: 'drinks' },
  { id: 'dr03', name: 'كانز', price: 22, category: 'drinks' },

  // ===== SWEET =====
  { id: 'sw01', name: 'كريمة عسل', desc: 'كريمة حلوة · عسل', price: 20, category: 'sweet' },
  { id: 'sw02', name: 'كريمة حلاوة', desc: 'كريمة حلوة · حلاوة', price: 20, category: 'sweet' },
  { id: 'sw03', name: 'كريمة مربى', desc: 'كريمة حلوة · مربى', price: 20, category: 'sweet' },
  { id: 'sw04', name: 'كريمة شوكولاتة', desc: 'كريمة حلوة · شوكولاتة سوداني', price: 25, category: 'sweet' },
  { id: 'sw05', name: 'كريمة لوتس شوكولاتة', desc: 'كريمة حلوة · لوتس · شوكولاتة سوداني', price: 25, category: 'sweet' },
  { id: 'sw06', name: 'ميكس حلو', desc: 'كريمة حلوة · عسل · مربى · شوكولاتة · سوداني', price: 30, category: 'sweet', featured: true },
  { id: 'sw07', name: 'ميكس حلو أوي', desc: 'كريمة حلوة · عسل · مربى · شوكولاتة · أوريو · كيندر · لوتس · سوداني', price: 35, category: 'sweet' },
  { id: 'sw08', name: 'صاروخ قطاميطو', desc: 'كريمة حلوة · عسل · مربى · شوكولاتة · أوريو · كيندر · لوتس · بستاشيو · سوداني', price: 50, category: 'sweet', featured: true },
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