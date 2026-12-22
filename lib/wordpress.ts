/**
 * Agrihub Vietnam - WordPress REST API Client
 * Kết nối Headless WordPress với Next.js 14 App Router
 */

import { Locale } from './i18n/types';
import { localizeProductName, hasVietnameseChars } from './i18n/product-names';
import { getCuratedNewsTranslation } from './i18n/news-translations';

export interface Product {
  id: string | number;
  slug: string;
  name: string;
  category: string;
  categoryGroup?: 'powder' | 'puree' | 'dried' | 'frozen' | string;
  processingMethod?: string;
  specs: string;
  application: string;
  moisture?: string;
  mesh?: string;
  brix?: string;
  shelfLife?: string;
  packaging?: string;
  storage?: string;
  moq?: string;
  grade?: string;
  specCode?: string;
  pdfUrl?: string;
  image?: string;
  content?: string;
  isFeatured?: boolean;
}

export interface WordPressACF {
  english_name?: string;
  name_en?: string;
  title_en?: string;
  excerpt_en?: string;
  content_en?: string;
  event_location_en?: string;
  chinese_name?: string;
  name_zh?: string;
  title_zh?: string;
  excerpt_zh?: string;
  content_zh?: string;
  event_location_zh?: string;
  event_date?: string;
  event_location?: string;
  external_url?: string;
  specs?: string;
  specs_en?: string;
  specs_zh?: string;
  description_en?: string;
  description_zh?: string;
  application?: string;
  applications?: string;
  moisture?: string;
  mesh?: string;
  mesh_size?: string;
  brix?: string;
  shelf_life?: string;
  shelflife?: string;
  packaging?: string;
  storage?: string;
  storage_condition?: string;
  moq?: string;
  grade?: string;
  spec_code?: string;
  pdf_tds?: string | { url?: string; title?: string };
  category?: string;
  category_group?: string;
  processing_method?: string;
  is_featured?: boolean | string | number | unknown[] | { value?: unknown };
  featured?: boolean | string | number | unknown[] | { value?: unknown };
  noi_bat?: boolean | string | number | unknown[] | { value?: unknown };
  san_pham_noi_bat?: boolean | string | number | unknown[] | { value?: unknown };
  image?: string | { url?: string; source_url?: string };
  product_image?: string | { url?: string; source_url?: string };
  [key: string]: unknown;
}

export interface WordPressPost {
  id: number;
  slug: string;
  title?: { rendered: string };
  content?: { rendered: string };
  excerpt?: { rendered: string };
  acf?: WordPressACF;
  sticky?: boolean;
  featured?: boolean | string | number;
  class_list?: string[];
  _embedded?: {
    'wp:featuredmedia'?: Array<{ source_url?: string }>;
    'wp:term'?: Array<
      Array<{ id: number; name: string; slug: string; taxonomy?: string }>
    >;
  };
  [key: string]: unknown;
}

export const FALLBACK_PRODUCTS_VI: Product[] = [
  {
    id: 'thanh-long-do',
    slug: 'thanh-long-do',
    category: 'Trái cây sấy',
    categoryGroup: 'dried',
    processingMethod: 'Sấy thăng hoa',
    name: 'Thanh Long Đỏ Sấy Thăng Hoa',
    specs: 'Độ ẩm theo yêu cầu | Cắt lát 5-7mm | Tự nhiên không chất bảo quản',
    application: 'Ứng dụng chính trong sản xuất thực phẩm & đồ uống',
    moisture: 'Theo yêu cầu của quý đối tác',
    mesh: 'Theo yêu cầu của quý đối tác',
    brix: 'Tiêu chuẩn tự nhiên',
    shelfLife: '12 - 24 tháng',
    packaging: 'Túi PE, Thùng Carton, Phuy',
    storage:
      'Bảo quản sản phẩm ở nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và đậy kín bao bì sau khi mở.',
    moq: 'Linh hoạt',
    grade: 'INDUSTRIAL F&B',
    specCode: 'SPEC-AGRI-TLD-01',
    isFeatured: true,
  },
  {
    id: 'dragon-fruit-powder',
    slug: 'dragon-fruit-powder',
    category: 'Bột sấy nghiền',
    categoryGroup: 'powder',
    processingMethod: 'Bột sấy nghiền',
    name: 'Bột Thanh Long Đỏ',
    specs: 'Độ ẩm ≤ 5% | 80-100 mesh | Tự nhiên không chất bảo quản',
    application:
      'Bánh kẹo, Đồ uống dinh dưỡng, Sữa chua, Tạo màu tự nhiên Clean-label',
    moisture: '≤ 5.0%',
    mesh: '80 - 100 mesh',
    brix: 'Tự nhiên từ quả',
    shelfLife: '12 tháng tính từ ngày sản xuất',
    packaging: '10g - 5000g/bịch hoặc theo yêu cầu khách hàng',
    storage:
      'Bảo quản sản phẩm ở nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và đậy kín bao bì sau khi mở.',
    moq: '100 kg (thử nghiệm) / 500 kg (sản xuất)',
    grade: 'INDUSTRIAL F&B',
    specCode: 'SPEC-AGRI-DFP-01',
    isFeatured: true,
  },
  {
    id: 'passion-fruit-powder',
    slug: 'passion-fruit-powder',
    category: 'Bột sấy phun',
    categoryGroup: 'powder',
    processingMethod: 'Bột sấy phun',
    name: 'Bột Chanh Dây Hòa Tan',
    specs: 'Độ tan > 95% | Vị chua thanh tự nhiên | Giàu Vitamin C',
    application: 'Trà trái cây, si-rô pha chế, nhân bánh ngọt, kem cao cấp',
    moisture: '≤ 4.5%',
    mesh: '100 mesh',
    brix: 'Chuẩn hóa theo yêu cầu',
    shelfLife: '12 tháng tính từ ngày sản xuất',
    packaging: '10g - 5000g/bịch hoặc theo yêu cầu khách hàng',
    storage:
      'Bảo quản sản phẩm ở nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và đậy kín bao bì sau khi mở.',
    moq: '100 kg',
    grade: 'INDUSTRIAL F&B',
    specCode: 'SPEC-AGRI-PFP-02',
    isFeatured: true,
  },
  {
    id: 'banana-powder',
    slug: 'banana-powder',
    category: 'Bột sấy phun',
    categoryGroup: 'powder',
    processingMethod: 'Bột sấy phun',
    name: 'Bột Chuối Sấy Phun',
    specs: 'Màu vàng kem | Hương thơm đậm đà | Dồi dào chất xơ & Kali',
    application:
      'Ngũ cốc ăn sáng, thức ăn dặm trẻ em, sinh tố protein, bánh quy',
    moisture: '≤ 5.0%',
    mesh: '80 mesh',
    brix: 'Tự nhiên',
    shelfLife: '12 tháng tính từ ngày sản xuất',
    packaging: '10g - 5000g/bịch hoặc theo yêu cầu khách hàng',
    storage:
      'Bảo quản sản phẩm ở nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và đậy kín bao bì sau khi mở.',
    moq: '200 kg',
    grade: 'INDUSTRIAL F&B',
    specCode: 'SPEC-AGRI-BNP-01',
    isFeatured: false,
  },
  {
    id: 'freeze-dried-mango',
    slug: 'freeze-dried-mango',
    category: 'Trái cây sấy',
    categoryGroup: 'dried',
    processingMethod: 'Sấy thăng hoa',
    name: 'Xoài Sấy Thăng Hoa',
    specs:
      'Độ ẩm ≤ 3% | Cắt lát 5-7mm | Giữ nguyên 98% vi chất & màu vàng tươi',
    application: 'Ngũ cốc ăn sáng, Socola bọc trái cây, Snack cao cấp',
    moisture: '≤ 3.0%',
    mesh: 'Cắt lát 5-7mm hoặc dạng hạt 3-5mm',
    brix: '14 - 16 Brix tự nhiên',
    shelfLife: '12 tháng tính từ ngày sản xuất',
    packaging: '400g',
    storage: 'Nơi khô ráo, thoáng mát và đóng kín sau khi dùng',
    moq: '200 kg',
    grade: 'PREMIUM EXPORT',
    specCode: 'SPEC-AGRI-FDM-02',
    isFeatured: true,
  },
  {
    id: 'freeze-dried-jackfruit',
    slug: 'freeze-dried-jackfruit',
    category: 'Trái cây sấy',
    categoryGroup: 'dried',
    processingMethod: 'Sấy thăng hoa',
    name: 'Mít Sấy Thăng Hoa',
    specs:
      'Vàng óng tự nhiên | Giòn xốp thơm lừng | Không chiên dầu, không đường',
    application:
      'Snack văn phòng lành mạnh, granola, topping kem & trà hoa quả',
    moisture: '≤ 4.0%',
    mesh: 'Nguyên múi hoặc nửa múi',
    brix: 'Tự nhiên từ quả',
    shelfLife: '12 tháng tính từ ngày sản xuất',
    packaging: '400g',
    storage: 'Nơi khô ráo thoáng mát, đóng kín miệng túi sau khi dùng',
    moq: '200 kg',
    grade: 'PREMIUM EXPORT',
    specCode: 'SPEC-AGRI-FDJ-01',
    isFeatured: true,
  },
  {
    id: 'frozen-mango',
    slug: 'frozen-mango',
    category: 'Trái cây đông lạnh',
    categoryGroup: 'frozen',
    processingMethod: 'Cấp đông IQF',
    name: 'Xoài Cấp Đông IQF',
    specs:
      'Cấp đông nhanh IQF (-35°C) | Tự nhiên | Cắt hạt lựu 15x15mm hoặc nửa quả',
    application: 'Sinh tố, Topping trà trái cây, Kem xoài, Mứt F&B',
    moisture: 'Dạng đông rời IQF',
    mesh: 'Cắt hạt lựu 10-15mm / Má xoài',
    brix: '13 - 15 Brix',
    shelfLife: '24 tháng kể từ ngày sản xuất',
    packaging: '1kg/bịch, 5kg/bịch, 10kg/bịch hoặc theo yêu cầu của khách hàng',
    storage: '18 °C',
    moq: '500 kg',
    grade: 'IQF EXPORT GRADE',
    specCode: 'SPEC-AGRI-FROZEN-01',
    isFeatured: true,
  },
  {
    id: 'frozen-dragon-fruit',
    slug: 'frozen-dragon-fruit',
    category: 'Trái cây đông lạnh',
    categoryGroup: 'frozen',
    processingMethod: 'Cấp đông IQF',
    name: 'Thanh Long Đỏ Cấp Đông IQF',
    specs: 'Đông rời từng hạt IQF | Ruột đỏ thắm Tự nhiên | Cắt hạt 10x10mm',
    application: 'Trà hoa quả thương mại, smoothie bowl, sữa chua công nghiệp',
    moisture: 'Dạng đông rời IQF',
    mesh: 'Hạt lựu đều đặn 10x10mm',
    brix: '10 - 12 Brix',
    shelfLife: '24 tháng kể từ ngày sản xuất',
    packaging: '1kg/bịch, 5kg/bịch, 10kg/bịch hoặc theo yêu cầu khách hàng',
    storage: '18 °C',
    moq: '500 kg',
    grade: 'IQF EXPORT GRADE',
    specCode: 'SPEC-AGRI-FROZEN-02',
    isFeatured: false,
  },
  {
    id: 'passion-fruit-puree',
    slug: 'passion-fruit-puree',
    category: 'Nước cốt',
    categoryGroup: 'puree',
    processingMethod: 'Nước cốt nguyên chất',
    name: 'Nước Cốt Chanh Dây Không Hạt',
    specs: 'Brix 14-16% | Tiệt trùng Aseptic | 100% nguyên chất đậm đặc',
    application: 'Sản xuất nước giải khát, Sữa chua uống, Kem que, Mứt sốt F&B',
    moisture: 'Dạng lỏng sánh mịn (Puree)',
    mesh: 'Lọc qua lưới 0.5mm không còn hạt',
    brix: '14 - 16%',
    shelfLife: '12 - 24 tháng',
    packaging:
      '1kg/bịch, 5kg/bịch, 10kg/bịch, đóng chai hoặc PET hoặc theo yêu cầu của khách hàng',
    storage: '18°C',
    moq: '1 phuy (200kg) hoặc 1 pallet',
    grade: 'ASEPTIC INDUSTRIAL',
    specCode: 'SPEC-AGRI-PFP-03',
    isFeatured: true,
  },
  {
    id: 'bot-oi-say-phun',
    slug: 'bot-oi-say-phun',
    category: 'Bột sấy phun',
    categoryGroup: 'powder',
    processingMethod: 'Sấy phun công nghệ cao',
    name: 'Bột Ổi Sấy Phun AGRIHUB',
    specs: 'Độ mịn cao | Hương ổi đặc trưng | Tự nhiên không chất bảo quản',
    application:
      'Bột pha uống hương ổi, trà trái cây, sữa chua, kem, bánh kẹo & ngũ cốc',
    moisture: 'Tiêu chuẩn theo yêu cầu',
    mesh: 'Bột mịn đồng đều',
    brix: 'Thử mẫu theo công thức',
    shelfLife: 'Theo công bố trên bao bì',
    packaging: 'Đa dạng quy cách B2B theo nhu cầu',
    storage:
      'Bảo quản sản phẩm ở nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và đậy kín bao bì sau khi mở.',
    moq: 'Linh hoạt theo đơn hàng',
    grade: 'SPRAY-DRIED INDUSTRIAL',
    specCode: 'SPEC-AGRI-GVP-01',
    image: '/images/products/bot-oi-say-phun.jpg',
    isFeatured: true,
  },
  {
    id: 'bot-oi-say-nghien',
    slug: 'bot-oi-say-nghien',
    category: 'Bột sấy nghiền',
    categoryGroup: 'powder',
    processingMethod: 'Sấy khô và nghiền',
    name: 'Bột Ổi Sấy Nghiền AGRIHUB',
    specs:
      'Cấu trúc hạt tự nhiên | Cỡ rây mesh tùy chỉnh | Không chất bảo quản',
    application:
      'Bánh và thực phẩm nướng, granola, thanh ngũ cốc, đồ uống sánh',
    moisture: 'Tiêu chuẩn theo yêu cầu',
    mesh: 'Nghiền theo cỡ rây yêu cầu',
    brix: 'Tự nhiên từ quả',
    shelfLife: 'Theo công bố trên bao bì',
    packaging: 'Đa dạng quy cách B2B theo nhu cầu',
    storage:
      'Bảo quản sản phẩm ở nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và đậy kín bao bì sau khi mở.',
    moq: 'Linh hoạt theo đơn hàng',
    grade: 'MILLED INDUSTRIAL',
    specCode: 'SPEC-AGRI-GVM-02',
    image: '/images/products/bot-oi-say-nghien.jpg',
    isFeatured: true,
  },
  {
    id: 'puree-oi',
    slug: 'puree-oi',
    category: 'Puree trái cây',
    categoryGroup: 'puree',
    processingMethod: 'Xay nhuyễn thịt quả',
    name: 'Puree Ổi AGRIHUB',
    specs: 'Thịt quả sánh nhuyễn | Vị chua ngọt rõ nét | Không chất bảo quản',
    application:
      'Sinh tố ổi, nectar, sữa chua, kem, sốt ổi, nhân bánh & topping',
    moisture: 'Dạng thịt quả sánh nhuyễn',
    mesh: 'Xay nhuyễn mịn màng',
    brix: 'Tiêu chuẩn tự nhiên từ quả',
    shelfLife: 'Theo công bố trên bao bì',
    packaging: 'Quy cách chuyên dụng B2B / Túi vô trùng',
    storage: 'Bảo quản nhiệt độ quy định (kho mát/lạnh)',
    moq: 'Linh hoạt theo đơn hàng',
    grade: 'ASEPTIC PUREE INDUSTRIAL',
    specCode: 'SPEC-AGRI-GVP-03',
    image: '/images/products/puree-oi.jpg',
    isFeatured: true,
  },
  {
    id: 'oi-co-dac',
    slug: 'oi-co-dac',
    category: 'Ổi cô đặc',
    categoryGroup: 'puree',
    processingMethod: 'Cô đặc chân không',
    name: 'Ổi Cô Đặc AGRIHUB',
    specs:
      'Hàm lượng chất khô cao (°Brix) | Cô đặc chân không | Giảm khối lượng vận chuyển',
    application:
      'Nước giải khát hương ổi, syrup pha chế, sữa chua, kem, sốt mứt & nhân bánh',
    moisture: 'Dạng cô đặc sánh',
    mesh: 'Nền dịch hoặc puree cô đặc',
    brix: 'Điều chỉnh theo công thức khách hàng',
    shelfLife: 'Theo công bố trên bao bì',
    packaging: 'Quy cách chuyên dụng B2B / Phuy vô trùng',
    storage: 'Bảo quản nhiệt độ quy định (kho mát/lạnh)',
    moq: 'Linh hoạt theo đơn hàng',
    grade: 'VACUUM CONCENTRATE INDUSTRIAL',
    specCode: 'SPEC-AGRI-GVC-04',
    image: '/images/products/oi-co-dac.jpg',
    isFeatured: true,
  },
];

export const FALLBACK_PRODUCTS_EN: Product[] = [
  {
    id: 'thanh-long-do',
    slug: 'thanh-long-do',
    category: 'Freeze-Dried Fruit',
    categoryGroup: 'dried',
    processingMethod: 'Freeze-Dried',
    name: 'Freeze-Dried Red Dragon Fruit',
    specs: 'Moisture upon request | 5-7mm slices | 100% natural, clean-label',
    application: 'Main applications in food & beverage manufacturing',
    moisture: "Customized upon partner's request",
    mesh: "Customized upon partner's request",
    brix: 'Natural fruit standard',
    shelfLife: '12 - 24 months',
    packaging: 'PE bag, Carton box, drum',
    storage: 'Store in cool dry place, avoid direct sunlight',
    moq: 'Flexible',
    grade: 'INDUSTRIAL F&B',
    specCode: 'SPEC-AGRI-TLD-01',
    isFeatured: true,
  },
  {
    id: 'dragon-fruit-powder',
    slug: 'dragon-fruit-powder',
    category: 'Milled Fruit Powder',
    categoryGroup: 'powder',
    processingMethod: 'Milled Powder',
    name: 'Red Dragon Fruit Powder (Milled)',
    specs: 'Moisture ≤ 5% | 80-100 mesh | 100% natural, clean-label',
    application:
      'Confectionery, nutrition beverages, yogurt, clean-label natural coloring',
    moisture: '≤ 5.0%',
    mesh: '80 - 100 mesh',
    brix: 'Natural fruit sugar',
    shelfLife: '12 months from manufacturing date',
    packaging: '10g - 5000g/bag or custom requested',
    storage: 'Store in cool, dry place, avoid direct sunlight',
    moq: '100 kg (trial) / 500 kg (commercial)',
    grade: 'INDUSTRIAL F&B',
    specCode: 'SPEC-AGRI-DFP-01',
    isFeatured: true,
  },
  {
    id: 'passion-fruit-powder',
    slug: 'passion-fruit-powder',
    category: 'Spray-Dried Powder',
    categoryGroup: 'powder',
    processingMethod: 'Spray-Dried Powder',
    name: 'Instant Passion Fruit Powder',
    specs: 'Solubility > 95% | Natural refreshing tartness | Rich in Vitamin C',
    application:
      'Fruit teas, beverage syrups, bakery fillings, gourmet ice cream',
    moisture: '≤ 4.5%',
    mesh: '100 mesh',
    brix: 'Standardized upon request',
    shelfLife: '12 months from manufacturing date',
    packaging: '10g - 5000g/bag or custom requested',
    storage: 'Store in cool, dry place, avoid direct sunlight',
    moq: '100 kg',
    grade: 'INDUSTRIAL F&B',
    specCode: 'SPEC-AGRI-PFP-02',
    isFeatured: true,
  },
  {
    id: 'banana-powder',
    slug: 'banana-powder',
    category: 'Spray-Dried Powder',
    categoryGroup: 'powder',
    processingMethod: 'Spray-Dried Powder',
    name: 'Spray-Dried Banana Powder',
    specs:
      'Creamy yellow | Rich natural aroma | High dietary fiber & Potassium',
    application: 'Breakfast cereals, baby food, protein smoothies, biscuits',
    moisture: '≤ 5.0%',
    mesh: '80 mesh',
    brix: 'Natural',
    shelfLife: '12 months from manufacturing date',
    packaging: '10g - 5000g/bag or custom requested',
    storage: 'Store in cool, dry place, avoid direct sunlight',
    moq: '200 kg',
    grade: 'INDUSTRIAL F&B',
    specCode: 'SPEC-AGRI-BNP-01',
    isFeatured: false,
  },
  {
    id: 'freeze-dried-mango',
    slug: 'freeze-dried-mango',
    category: 'Freeze-Dried Fruit',
    categoryGroup: 'dried',
    processingMethod: 'Freeze-Dried',
    name: 'Freeze-Dried Mango Slices',
    specs: 'Moisture ≤ 3% | 5-7mm cut slices | Crisp texture & authentic taste',
    application: 'Granola cereal, chocolate enrobing, gourmet fruit snacks',
    moisture: '≤ 3.0%',
    mesh: '5-7mm slices or 3-5mm granules',
    brix: '14 - 16 Brix natural',
    shelfLife: '12 months from manufacturing date',
    packaging: '400g',
    storage: 'Store in a cool, dry place and seal tightly after use',
    moq: '200 kg',
    grade: 'PREMIUM EXPORT',
    specCode: 'SPEC-AGRI-FDM-02',
    isFeatured: true,
  },
  {
    id: 'freeze-dried-jackfruit',
    slug: 'freeze-dried-jackfruit',
    category: 'Freeze-Dried Fruit',
    categoryGroup: 'dried',
    processingMethod: 'Freeze-Dried',
    name: 'Freeze-Dried Jackfruit Pieces',
    specs: 'Natural golden aroma | Crisp texture | Zero added oil, zero sugar',
    application:
      'Office healthy snacking, premium tea blends, artisanal bakery',
    moisture: '≤ 4.0%',
    mesh: 'Whole / Half pods',
    brix: 'Natural fruit sugar',
    shelfLife: '12 months from manufacturing date',
    packaging: '400g',
    storage: 'Store in cool dry place, seal tightly',
    moq: '200 kg',
    grade: 'PREMIUM EXPORT',
    specCode: 'SPEC-AGRI-FDJ-01',
    isFeatured: true,
  },
  {
    id: 'frozen-mango',
    slug: 'frozen-mango',
    category: 'Frozen Fruit (IQF)',
    categoryGroup: 'frozen',
    processingMethod: 'IQF Frozen Fruit',
    name: 'IQF Frozen Mango Chunks',
    specs:
      'Individually Quick Frozen (-35°C) | Natural sweet aroma | 15x15mm diced',
    application:
      'Smoothie purees, beverage toppings, fruit bowls, industrial confectionery',
    moisture: 'Frozen fruit chunks',
    mesh: '10-15mm diced / whole cheeks',
    brix: '13 - 15° Brix',
    shelfLife: '24 months from manufacturing date',
    packaging: '1kg/bag, 5kg/bag, 10kg/bag or custom requested',
    storage: '18 °C',
    moq: '500 kg',
    grade: 'IQF EXPORT GRADE',
    specCode: 'SPEC-AGRI-FROZEN-01',
    isFeatured: true,
  },
  {
    id: 'frozen-dragon-fruit',
    slug: 'frozen-dragon-fruit',
    category: 'Frozen Fruit (IQF)',
    categoryGroup: 'frozen',
    processingMethod: 'IQF Frozen Fruit',
    name: 'IQF Frozen Red Dragon Fruit Dices',
    specs:
      'Individually Quick Frozen | 100% natural red flesh | 10x10mm uniform dices',
    application:
      'Commercial fruit tea, smoothie packs, sorbet, dairy yogurt base',
    moisture: 'Frozen fruit dices',
    mesh: '10x10mm uniform diced',
    brix: '10 - 12° Brix',
    shelfLife: '24 months from manufacturing date',
    packaging: '1kg/bag, 5kg/bag, 10kg/bag or custom requested',
    storage: '18 °C',
    moq: '500 kg',
    grade: 'IQF EXPORT GRADE',
    specCode: 'SPEC-AGRI-FROZEN-02',
    isFeatured: false,
  },
  {
    id: 'passion-fruit-puree',
    slug: 'passion-fruit-puree',
    category: 'Puree & Juice',
    categoryGroup: 'puree',
    processingMethod: 'Puree & Juice',
    name: 'Seedless Passion Fruit Puree (Concentrate)',
    specs: 'Brix 14-16% | Pasteurised aseptic | 100% pure concentrate',
    application:
      'Juice manufacturing, beverage syrups, drinking yogurt, ice cream',
    moisture: 'Smooth liquid puree',
    mesh: 'Filtered through 0.5mm mesh seedless',
    brix: '14 - 16%',
    shelfLife: '12 - 24 months',
    packaging: '1kg/bag, 5kg/bag, 10kg/bag, bottled or PET or custom requested',
    storage: '18°C',
    moq: '1 drum (200kg) or 1 pallet',
    grade: 'ASEPTIC INDUSTRIAL',
    specCode: 'SPEC-AGRI-PFP-03',
    isFeatured: true,
  },
  {
    id: 'bot-oi-say-phun',
    slug: 'bot-oi-say-phun',
    category: 'Spray-Dried Powder',
    categoryGroup: 'powder',
    processingMethod: 'High-Tech Spray Drying',
    name: 'Spray-Dried Guava Powder',
    specs: 'High fineness | Characteristic aroma | 100% natural, clean-label',
    application:
      'Instant drink mixes, fruit tea infusions, yogurt, ice cream, bakery and nutrition blends',
    moisture: 'Standardized upon request',
    mesh: 'Superfine powder',
    brix: 'Validated via trial formula',
    shelfLife: 'According to packaging dossier',
    packaging: 'Diverse industrial B2B bulk packaging',
    storage: 'Store in a cool, dry place, avoid direct sunlight, keep sealed',
    moq: 'Flexible according to order',
    grade: 'SPRAY-DRIED INDUSTRIAL',
    specCode: 'SPEC-AGRI-GVP-01',
    image: '/images/products/bot-oi-say-phun.jpg',
    isFeatured: true,
  },
  {
    id: 'bot-oi-say-nghien',
    slug: 'bot-oi-say-nghien',
    category: 'Milled Powder',
    categoryGroup: 'powder',
    processingMethod: 'Dehydration and Fine Milling',
    name: 'Dried and Milled Guava Powder',
    specs: 'Natural fruit particle structure | Custom mesh | Clean-label',
    application:
      'Bakery and pastries, granola, breakfast cereals, pulpy beverages',
    moisture: 'Standardized upon request',
    mesh: 'Adjusted per sieve mesh specification',
    brix: 'Natural fruit content',
    shelfLife: 'According to packaging dossier',
    packaging: 'Diverse industrial B2B bulk packaging',
    storage: 'Store in a cool, dry place, avoid direct sunlight, keep sealed',
    moq: 'Flexible according to order',
    grade: 'MILLED INDUSTRIAL',
    specCode: 'SPEC-AGRI-GVM-02',
    image: '/images/products/bot-oi-say-nghien.jpg',
    isFeatured: true,
  },
  {
    id: 'puree-oi',
    slug: 'puree-oi',
    category: 'Fruit Purée',
    categoryGroup: 'puree',
    processingMethod: 'Smooth Pulp Refining',
    name: 'Guava Purée',
    specs:
      'Smooth velvety fruit pulp | Balanced sweet-tart flavor | No preservatives',
    application:
      'Smoothies, nectars, drinkable yogurt, ice cream, fruit glazes & toppings',
    moisture: 'Velvety homogeneous fruit purée',
    mesh: 'Smooth refined pulp',
    brix: 'Natural fruit standard',
    shelfLife: 'According to packaging dossier',
    packaging: 'B2B aseptic bags in drums / pails',
    storage: 'Regulated cold chain temperature',
    moq: 'Flexible according to order',
    grade: 'ASEPTIC PUREE INDUSTRIAL',
    specCode: 'SPEC-AGRI-GVP-03',
    image: '/images/products/puree-oi.jpg',
    isFeatured: true,
  },
  {
    id: 'oi-co-dac',
    slug: 'oi-co-dac',
    category: 'Concentrate',
    categoryGroup: 'puree',
    processingMethod: 'Low-Temperature Vacuum Evaporation',
    name: 'Guava Concentrate',
    specs:
      'High soluble solids (°Brix) | Vacuum low-temp evaporation | Freight-optimized',
    application:
      'Guava soft drinks, beverage syrups, fruit sauces, yogurt base & confectioneries',
    moisture: 'Viscous fruit concentrate',
    mesh: 'Refined juice/puree base',
    brix: 'Adjusted to client target Brix',
    shelfLife: 'According to packaging dossier',
    packaging: 'B2B aseptic bags in industrial drums',
    storage: 'Regulated cold chain temperature',
    moq: 'Flexible according to order',
    grade: 'VACUUM CONCENTRATE INDUSTRIAL',
    specCode: 'SPEC-AGRI-GVC-04',
    image: '/images/products/oi-co-dac.jpg',
    isFeatured: true,
  },
];

export const FALLBACK_PRODUCTS_ZH: Product[] = [
  {
    id: 'thanh-long-do',
    slug: 'thanh-long-do',
    category: '精品冻干果品',
    categoryGroup: 'dried',
    processingMethod: '冻干脆片',
    name: '冻干红心火龙果脆片',
    specs: '水分按需定制 | 5-7mm 原切片 | 100% 纯天然清洁标签',
    application: '主要应用于食品与饮料生产制造',
    moisture: '按客户需求定制',
    mesh: '按客户需求定制',
    brix: '自然风味标准',
    shelfLife: '12 - 24 个月',
    packaging: 'PE袋，瓦楞纸箱，桶装',
    storage: '阴凉干燥处存放，避免阳光直射',
    moq: '灵活起订',
    grade: '工业级 F&B',
    specCode: 'SPEC-AGRI-TLD-01',
    isFeatured: true,
  },
  {
    id: 'dragon-fruit-powder',
    slug: 'dragon-fruit-powder',
    category: '低温研磨果粉',
    categoryGroup: 'powder',
    processingMethod: '低温研磨果粉',
    name: '红心火龙果原粉 (低温研磨)',
    specs: '含水率 ≤ 5% | 80-100目 | 100%纯天然清洁标签',
    application: '烘焙糖果、功能饮料、风味酸奶、天然健康护色',
    moisture: '≤ 5.0%',
    mesh: '80 - 100 目',
    brix: '纯天然果糖',
    shelfLife: '自生产之日起12个月',
    packaging: '10g - 5000g/袋或按客户要求定制',
    storage: '阴凉干燥处存放，避免阳光直射',
    moq: '100 kg (中试打样) / 500 kg (商业量产)',
    grade: 'INDUSTRIAL F&B',
    specCode: 'SPEC-AGRI-DFP-01',
    isFeatured: true,
  },
  {
    id: 'passion-fruit-powder',
    slug: 'passion-fruit-powder',
    category: '喷雾干燥果粉',
    categoryGroup: 'powder',
    processingMethod: '喷雾干燥果粉',
    name: '速溶百香果粉 (喷雾干燥)',
    specs: '溶解度 > 95% | 天然纯正清爽酸甜 | 富含维C与矿物质',
    application: '调饮果茶、风味糖浆、西点烘焙夹心、高端冰淇淋',
    moisture: '≤ 4.5%',
    mesh: '100 目',
    brix: '可按需标准化调配',
    shelfLife: '自生产之日起12个月',
    packaging: '10g - 5000g/袋或按客户要求定制',
    storage: '阴凉干燥处存放，避免阳光直射',
    moq: '100 kg',
    grade: 'INDUSTRIAL F&B',
    specCode: 'SPEC-AGRI-PFP-02',
    isFeatured: true,
  },
  {
    id: 'banana-powder',
    slug: 'banana-powder',
    category: '喷雾干燥果粉',
    categoryGroup: 'powder',
    processingMethod: '喷雾干燥果粉',
    name: '喷雾干燥香蕉粉',
    specs: '奶黄原色 | 浓郁香蕉天然风味 | 富含膳食纤维与钾元素',
    application: '早餐饮食麦片、婴幼儿辅食、蛋白营养粉、饼干点心',
    moisture: '≤ 5.0%',
    mesh: '80 目',
    brix: '天然',
    shelfLife: '自生产之日起12个月',
    packaging: '10g - 5000g/袋或按客户要求定制',
    storage: '阴凉干燥处存放，避免阳光直射',
    moq: '200 kg',
    grade: 'INDUSTRIAL F&B',
    specCode: 'SPEC-AGRI-BNP-01',
    isFeatured: false,
  },
  {
    id: 'freeze-dried-mango',
    slug: 'freeze-dried-mango',
    category: '冻干精品果干',
    categoryGroup: 'dried',
    processingMethod: '冻干果品',
    name: '冻干芒果脆片 (Freeze-Dried Mango)',
    specs: '含水率 ≤ 3% | 5-7mm原切片 | 98%锁鲜保形保风味',
    application: '早餐谷物燕麦、巧克力果脆涂层、高档轻食果干',
    moisture: '≤ 3.0%',
    mesh: '5-7mm 原切片或 3-5mm 颗粒',
    brix: '14 - 16 Brix 天然果糖',
    shelfLife: '自生产之日起12个月',
    packaging: '400g',
    storage: '置于阴凉干燥处，使用后密封保存',
    moq: '200 kg',
    grade: 'PREMIUM EXPORT',
    specCode: 'SPEC-AGRI-FDM-02',
    isFeatured: true,
  },
  {
    id: 'freeze-dried-jackfruit',
    slug: 'freeze-dried-jackfruit',
    category: '冻干精品果干',
    categoryGroup: 'dried',
    processingMethod: '冻干果品',
    name: '冻干菠萝蜜脆片 (FD Jackfruit)',
    specs: '自然金黄亮泽 | 浓郁原果香气 | 非油炸、零添加糖',
    application: '低卡健康零食、轻食燕麦杯、高端花果茶拼配',
    moisture: '≤ 4.0%',
    mesh: '整瓣 / 半瓣',
    brix: '纯天然原糖',
    shelfLife: '自生产之日起12个月',
    packaging: '400g',
    storage: '置于阴凉干燥处，使用后密封保存',
    moq: '200 kg',
    grade: 'PREMIUM EXPORT',
    specCode: 'SPEC-AGRI-FDJ-01',
    isFeatured: true,
  },
  {
    id: 'frozen-mango',
    slug: 'frozen-mango',
    category: '冷冻水果 (IQF)',
    categoryGroup: 'frozen',
    processingMethod: '冷冻水果 (IQF)',
    name: 'IQF 单体速冻芒果丁',
    specs: '单体速冻 (-35°C) | 保留热带原果纯甜风味 | 15x15mm 规则丁块',
    application: '现制茶饮鲜果顶料、冰沙泥原浆、水果酸奶捞、烘焙果酱',
    moisture: '冷冻原果丁',
    mesh: '10-15mm 丁块 / 半果瓣',
    brix: '13 - 15° Brix',
    shelfLife: '自生产之日起24个月',
    packaging: '1kg/袋、5kg/袋、10kg/袋或按客户要求定制',
    storage: '18 °C',
    moq: '500 kg',
    grade: 'IQF EXPORT GRADE',
    specCode: 'SPEC-AGRI-FROZEN-01',
    isFeatured: true,
  },
  {
    id: 'frozen-dragon-fruit',
    slug: 'frozen-dragon-fruit',
    category: '冷冻水果 (IQF)',
    categoryGroup: 'frozen',
    processingMethod: '冷冻水果 (IQF)',
    name: 'IQF 单体速冻红心火龙果丁',
    specs: '单体速冻锁鲜 | 100% 天然艳丽红心果肉 | 10x10mm 均一立方丁',
    application: '特调果茶调色调味、鲜榨果昔、冰淇淋雪葩原料',
    moisture: '冷冻原果粒',
    mesh: '10x10mm 规则立方体',
    brix: '10 - 12° Brix',
    shelfLife: '自生产之日起24个月',
    packaging: '1kg/袋、5kg/袋、10kg/袋或按客户要求定制',
    storage: '18 °C',
    moq: '500 kg',
    grade: 'IQF EXPORT GRADE',
    specCode: 'SPEC-AGRI-FROZEN-02',
    isFeatured: false,
  },
  {
    id: 'passion-fruit-puree',
    slug: 'passion-fruit-puree',
    category: '果浆与原汁',
    categoryGroup: 'puree',
    processingMethod: '果浆与原汁',
    name: '无籽浓缩百香果原浆 (Puree)',
    specs: '糖度 14-16 Brix | 高温瞬时巴氏杀菌 | 无菌灌装',
    application: '果汁原浆、调配饮品、特调风味糖浆、高端冰淇淋',
    moisture: '浓稠原果浆 (Puree)',
    mesh: '0.5mm 超细不锈钢筛网过滤无籽',
    brix: '14 - 16%',
    shelfLife: '12 - 24 个月',
    packaging: '1kg/袋、5kg/袋、10kg/袋，瓶装或PET装或按客户要求定制',
    storage: '18°C',
    moq: '1 桶 (200kg) 或 1 托盘',
    grade: 'ASEPTIC INDUSTRIAL',
    specCode: 'SPEC-AGRI-PFP-03',
    isFeatured: true,
  },
  {
    id: 'bot-oi-say-phun',
    slug: 'bot-oi-say-phun',
    category: '喷雾干燥果粉',
    categoryGroup: 'powder',
    processingMethod: '先进喷雾干燥工艺',
    name: '喷雾干燥番石榴粉',
    specs: '微细粉末 | 特征香气浓郁 | 100%纯天然清洁标签',
    application: '固体冲调饮品、乳酸菌饮品、特调果茶、糖果焙烤及代餐营养粉',
    moisture: '依客户标准定制',
    mesh: '超细微粉',
    brix: '配方试验基准',
    shelfLife: '以官方产品标贴为准',
    packaging: '工业级防潮多层铝箔袋或依需求定制',
    storage: '阴凉干燥处，避免阳光直射，开封后密封',
    moq: '根据订单灵活确定',
    grade: 'SPRAY-DRIED INDUSTRIAL',
    specCode: 'SPEC-AGRI-GVP-01',
    image: '/images/products/bot-oi-say-phun.jpg',
    isFeatured: true,
  },
  {
    id: 'bot-oi-say-nghien',
    slug: 'bot-oi-say-nghien',
    category: '研磨果粉',
    categoryGroup: 'powder',
    processingMethod: '脱水烘干与精密研磨',
    name: '烘干研磨番石榴粉',
    specs: '保留天然果肉颗粒结构 | 筛网目数可调 | 清洁标签',
    application: '烘焙饼干、海绵蛋糕、Granola谷物棒、营养代餐粉及浓郁质感饮品',
    moisture: '依客户标准定制',
    mesh: '按客户指定目数精密研磨',
    brix: '天然原果固形物',
    shelfLife: '以官方产品标贴为准',
    packaging: '工业级多层防潮袋或按需定制',
    storage: '阴凉干燥处，避免阳光直射，开封后密封',
    moq: '根据订单灵活确定',
    grade: 'MILLED INDUSTRIAL',
    specCode: 'SPEC-AGRI-GVM-02',
    image: '/images/products/bot-oi-say-nghien.jpg',
    isFeatured: true,
  },
  {
    id: 'puree-oi',
    slug: 'puree-oi',
    category: '原果浆',
    categoryGroup: 'puree',
    processingMethod: '果肉精细均质打浆',
    name: '番石榴原果浆',
    specs: '浓郁细腻果肉浆体 | 特征香气保留 | 零防腐剂',
    application: '果昔、调味发酵乳、高端冰淇淋、烘焙果泥夹心及淋面果酱',
    moisture: '均质细腻流体果浆',
    mesh: '精细均质去籽',
    brix: '天然原果糖度标准',
    shelfLife: '以官方产品标贴为准',
    packaging: '无菌袋配铁桶/大桶或按需定制',
    storage: '必须遵循规定冷链低温储存',
    moq: '根据订单灵活确定',
    grade: 'ASEPTIC PUREE INDUSTRIAL',
    specCode: 'SPEC-AGRI-GVP-03',
    image: '/images/products/puree-oi.jpg',
    isFeatured: true,
  },
  {
    id: 'oi-co-dac',
    slug: 'oi-co-dac',
    category: '浓缩果汁/浆',
    categoryGroup: 'puree',
    processingMethod: '低温真空减压浓缩',
    name: '番石榴浓缩汁/浆',
    specs: '高可溶性固形物(°Brix) | 低温真空浓缩 | 显著节约物流能耗',
    application: '饮料复原果汁、风味糖浆、软糖果冻、调味酸奶底料及烘焙调味',
    moisture: '浓稠物料流体',
    mesh: '清汁或果浆基底精制',
    brix: '依客户配方指标精准调控',
    shelfLife: '以官方产品标贴为准',
    packaging: '无菌工业大桶或按需定制',
    storage: '必须遵循规定冷链低温储存',
    moq: '根据订单灵活确定',
    grade: 'VACUUM CONCENTRATE INDUSTRIAL',
    specCode: 'SPEC-AGRI-GVC-04',
    image: '/images/products/oi-co-dac.jpg',
    isFeatured: true,
  },
];

export const FALLBACK_PRODUCTS = FALLBACK_PRODUCTS_VI;

export function getFallbackProducts(lang: Locale = 'vi'): Product[] {
  if (lang === 'en') return FALLBACK_PRODUCTS_EN;
  if (lang === 'zh') return FALLBACK_PRODUCTS_ZH;
  return FALLBACK_PRODUCTS_VI;
}

// Quản lý trạng thái kết nối máy chủ để tránh nghẽn DNS khi offline
let isHostOffline = false;
let lastHostCheckTime = 0;
const OFFLINE_RETRY_INTERVAL_MS = 8000;

/**
 * Xử lý URL API WordPress
 */
function getApiBaseUrl(): string {
  const envUrl =
    process.env.WORDPRESS_API_URL || 'http://agrihub-cms.local/wp-json/wp/v2';
  return envUrl.replace(/\/+$/, '');
}

/**
 * Kiểm tra URL có trỏ tới môi trường local (.local, localhost, 127.0.0.1) hay không
 */
function isLocalHostUrl(urlStr: string): boolean {
  try {
    const { hostname } = new URL(urlStr);
    return (
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname.endsWith('.local')
    );
  } catch {
    return false;
  }
}

/**
 * Lấy origin (scheme + host) của WORDPRESS_API_URL để chuẩn hóa URL media khi qua tunnel/proxy
 */
function getApiOrigin(): string | null {
  try {
    return new URL(getApiBaseUrl()).origin;
  } catch {
    return null;
  }
}

/**
 * Chuyển đổi URL media/PDF từ domain .local sang origin công khai của WORDPRESS_API_URL (khi chạy qua tunnel/cloud)
 */
function rewriteLocalAssetUrl(assetUrl?: string | null): string | undefined {
  if (!assetUrl) return undefined;
  const apiOrigin = getApiOrigin();
  if (!apiOrigin || isLocalHostUrl(apiOrigin)) {
    return assetUrl;
  }
  try {
    const parsed = new URL(assetUrl);
    if (isLocalHostUrl(assetUrl)) {
      return `${apiOrigin}${parsed.pathname}${parsed.search}${parsed.hash}`;
    }
  } catch {
    // Giữ nguyên nếu là đường dẫn tương đối hoặc URL không hợp lệ
  }
  return assetUrl;
}

/**
 * Thay thế các URL .local bên trong nội dung HTML trả về từ WordPress
 */
function rewriteLocalAssetUrlsInHtml(html?: string): string | undefined {
  if (!html) return html;
  const apiOrigin = getApiOrigin();
  if (!apiOrigin || isLocalHostUrl(apiOrigin)) {
    return html;
  }
  return html.replace(
    /https?:\/\/(?:[a-z0-9-]+\.local|localhost(?::\d+)?|127\.0\.0\.1(?::\d+)?)/gi,
    apiOrigin,
  );
}

/**
 * Chuẩn hóa HTML từ WordPress Editor (Classic / Gutenberg):
 * - Viết lại URL ảnh local sang origin thực tế
 * - Gỡ bỏ inline style gây giãn chữ, lệch căn lề hoặc vỡ chiều rộng (width cố định)
 * - Gỡ thẻ <font> cũ và chuẩn hóa ký tự &nbsp; thừa
 */
export function sanitizeWordPressHtml(html?: string): string {
  if (!html) return '';
  const rewritten = rewriteLocalAssetUrlsInHtml(html) ?? html;
  return rewritten
    .replace(/\s+style\s*=\s*(?:"[^"]*"|'[^']*')/gi, '')
    .replace(/<\/?font\b[^>]*>/gi, '')
    .replace(/(?:&nbsp;|\u00A0)+/gi, ' ')
    .replace(/<p>\s*<\/p>/gi, '')
    .trim();
}

/**
 * Hàm giải mã ký tự HTML entities cơ bản từ tiêu đề/nội dung WordPress
 */
export function cleanHtmlEntities(text: string): string {
  if (!text) return '';
  return text
    .replace(/<[^>]*>/g, '')
    .replace(/&#8211;/g, '–')
    .replace(/&#8212;/g, '—')
    .replace(/&#8216;/g, "'")
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;/g, '"')
    .replace(/&#8221;/g, '"')
    .replace(/&#8230;/g, '…')
    .replace(/&hellip;/g, '…')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, dec) => {
      try {
        return String.fromCharCode(Number(dec));
      } catch {
        return _;
      }
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      try {
        return String.fromCharCode(parseInt(hex, 16));
      } catch {
        return _;
      }
    })
    .replace(/&amp;/g, '&')
    .trim();
}

/**
 * Kiểm tra giá trị trường nổi bật từ ACF (hỗ trợ True/False, Checkbox mảng, Select/Radio, chuỗi, số)
 */
function isTruthyFeaturedField(val: unknown): boolean {
  if (val === true || val === 1) return true;
  if (typeof val === 'string') {
    const normalized = val.trim().toLowerCase();
    return (
      normalized === '1' ||
      normalized === 'true' ||
      normalized === 'yes' ||
      normalized === 'on' ||
      normalized === 'co' ||
      normalized === 'có' ||
      normalized === 'featured' ||
      normalized === 'noi_bat' ||
      normalized === 'noi-bat'
    );
  }
  if (Array.isArray(val)) {
    return val.some((item) => isTruthyFeaturedField(item));
  }
  if (val && typeof val === 'object' && 'value' in val) {
    return isTruthyFeaturedField((val as { value?: unknown }).value);
  }
  return false;
}

/**
 * Nhận diện toàn diện trạng thái Sản phẩm nổi bật từ WordPress:
 * 1. Trường ACF: is_featured, featured, noi_bat, san_pham_noi_bat
 * 2. Thuộc tính gốc WordPress / WooCommerce: sticky, featured, class_list ('featured' / 'product_visibility-featured')
 * 3. Danh mục / Thẻ / Taxonomy đính kèm: slug hoặc tên chứa 'noi-bat' / 'nổi bật' / 'featured'
 */
function extractProductIsFeatured(
  post: WordPressPost,
  acf: WordPressACF,
): boolean {
  if (
    isTruthyFeaturedField(acf.is_featured) ||
    isTruthyFeaturedField(acf.featured) ||
    isTruthyFeaturedField(acf.noi_bat) ||
    isTruthyFeaturedField(acf.san_pham_noi_bat)
  ) {
    return true;
  }

  if (post.sticky === true || isTruthyFeaturedField(post.featured)) {
    return true;
  }

  if (
    Array.isArray(post.class_list) &&
    post.class_list.some(
      (cls) =>
        cls === 'featured' ||
        cls === 'sticky' ||
        cls === 'product_visibility-featured' ||
        cls === 'category-noi-bat' ||
        cls === 'tag-noi-bat',
    )
  ) {
    return true;
  }

  const termGroups = post._embedded?.['wp:term'];
  if (Array.isArray(termGroups)) {
    for (const group of termGroups) {
      if (!Array.isArray(group)) continue;
      for (const term of group) {
        const slug = (term?.slug || '').toLowerCase();
        const name = cleanHtmlEntities(term?.name || '').toLowerCase();
        if (
          slug === 'featured' ||
          slug === 'noi-bat' ||
          slug === 'san-pham-noi-bat' ||
          slug.includes('noi-bat') ||
          slug.includes('featured') ||
          name.includes('nổi bật') ||
          name.includes('noi bat') ||
          name.includes('featured') ||
          name.includes('精选')
        ) {
          return true;
        }
      }
    }
  }

  return false;
}

/**
 * Chuyển đổi dữ liệu WordPress Post sang cấu trúc Product của Agrihub
 */
export function mapWordPressPostToProduct(
  post: WordPressPost,
  lang: Locale = 'vi',
): Product {
  const acf =
    post.acf && typeof post.acf === 'object' && !Array.isArray(post.acf)
      ? post.acf
      : {};

  // Lấy ảnh đại diện: ưu tiên trường ACF image/product_image, sau đó đến featured media của WordPress
  const featuredMedia = post._embedded?.['wp:featuredmedia']?.[0]?.source_url;
  let imageUrl: string | undefined = featuredMedia;

  if (typeof acf.image === 'string' && acf.image.trim()) {
    imageUrl = acf.image;
  } else if (
    acf.image &&
    typeof acf.image === 'object' &&
    'url' in acf.image &&
    typeof acf.image.url === 'string'
  ) {
    imageUrl = acf.image.url;
  } else if (
    typeof acf.product_image === 'string' &&
    acf.product_image.trim()
  ) {
    imageUrl = acf.product_image;
  } else if (
    acf.product_image &&
    typeof acf.product_image === 'object' &&
    'url' in acf.product_image &&
    typeof acf.product_image.url === 'string'
  ) {
    imageUrl = acf.product_image.url;
  }

  // Lấy trạng thái sản phẩm nổi bật (ACF, WooCommerce Featured, Sticky hoặc Category/Tag Nổi bật)
  const isFeatured = extractProductIsFeatured(post, acf);

  // Lấy danh mục mặc định ban đầu
  let defaultCategory = 'Nguyên liệu nông sản';
  let defaultSpecs = '';
  let defaultApp = 'Ứng dụng trong sản xuất thực phẩm & đồ uống';

  if (lang === 'en') {
    defaultCategory = 'Processed Agricultural Ingredients';
    defaultSpecs = '';
    defaultApp = 'Food & Beverage industrial manufacturing';
  } else if (lang === 'zh') {
    defaultCategory = '深加工特色农产品原料';
    defaultSpecs = '';
    defaultApp = '食品与饮料工业制造应用';
  }

  let categoryName = defaultCategory;
  if (typeof acf.category === 'string' && acf.category.trim()) {
    categoryName = acf.category;
  } else if (post._embedded?.['wp:term']?.[0]?.length) {
    const primaryTerms = post._embedded['wp:term'][0];
    const nonFeaturedTerm = primaryTerms.find((t) => {
      const slug = (t?.slug || '').toLowerCase();
      const name = (t?.name || '').toLowerCase();
      return (
        !slug.includes('noi-bat') &&
        !slug.includes('featured') &&
        !name.includes('nổi bật') &&
        !name.includes('noi bat') &&
        !name.includes('featured')
      );
    });
    categoryName =
      (nonFeaturedTerm || primaryTerms[0])?.name || defaultCategory;
  }

  // Lấy link PDF TDS
  let pdfUrl: string | undefined;
  if (typeof acf.pdf_tds === 'string') {
    pdfUrl = acf.pdf_tds;
  } else if (
    acf.pdf_tds &&
    typeof acf.pdf_tds === 'object' &&
    'url' in acf.pdf_tds
  ) {
    pdfUrl = acf.pdf_tds.url;
  }

  const rawTitle = post.title?.rendered || post.slug;
  let name = cleanHtmlEntities(rawTitle);

  // Lấy nhóm sản phẩm (Filter Trang chủ): powder | puree | dried | frozen
  let categoryGroup = '';
  let rawCategoryGroup = '';
  if (typeof acf.category_group === 'string') {
    rawCategoryGroup = acf.category_group.trim().toLowerCase();
  } else if (
    acf.category_group &&
    typeof acf.category_group === 'object' &&
    'value' in acf.category_group
  ) {
    rawCategoryGroup = String((acf.category_group as { value: string }).value)
      .trim()
      .toLowerCase();
  }

  if (
    rawCategoryGroup === 'puree' ||
    rawCategoryGroup.includes('cốt') ||
    rawCategoryGroup.includes('puree') ||
    rawCategoryGroup.includes('juice') ||
    rawCategoryGroup.includes('原浆') ||
    rawCategoryGroup.includes('原汁')
  ) {
    categoryGroup = 'puree';
  } else if (
    rawCategoryGroup === 'frozen' ||
    rawCategoryGroup.includes('đông') ||
    rawCategoryGroup.includes('cold') ||
    rawCategoryGroup.includes('iqf') ||
    rawCategoryGroup.includes('冷冻')
  ) {
    categoryGroup = 'frozen';
  } else if (
    rawCategoryGroup === 'powder' ||
    rawCategoryGroup.includes('bột') ||
    rawCategoryGroup.includes('powder') ||
    rawCategoryGroup.includes('粉')
  ) {
    categoryGroup = 'powder';
  } else if (
    rawCategoryGroup === 'dried' ||
    rawCategoryGroup.includes('sấy') ||
    rawCategoryGroup.includes('freeze') ||
    rawCategoryGroup.includes('dried') ||
    rawCategoryGroup.includes('干')
  ) {
    categoryGroup = 'dried';
  }

  if (!categoryGroup) {
    const combined = `${name} ${categoryName}`.toLowerCase();
    if (
      combined.includes('đông lạnh') ||
      combined.includes('frozen') ||
      combined.includes('iqf') ||
      combined.includes('冷冻')
    ) {
      categoryGroup = 'frozen';
    } else if (
      combined.includes('bột') ||
      combined.includes('powder') ||
      combined.includes('phun') ||
      combined.includes('nghiền') ||
      combined.includes('spray') ||
      combined.includes('milled') ||
      combined.includes('粉')
    ) {
      categoryGroup = 'powder';
    } else if (
      combined.includes('cốt') ||
      combined.includes('pure') ||
      combined.includes('juice') ||
      combined.includes('nước') ||
      combined.includes('原浆') ||
      combined.includes('原汁')
    ) {
      categoryGroup = 'puree';
    } else {
      categoryGroup = 'dried';
    }
  }

  // Lấy công nghệ chế biến / nhãn hiển thị trên Card (ví dụ: Nước cốt, Bột sấy phun, Bột sấy nghiền, Trái cây sấy...)
  let processingMethod = '';
  if (typeof acf.processing_method === 'string') {
    processingMethod = acf.processing_method.trim();
  } else if (
    acf.processing_method &&
    typeof acf.processing_method === 'object' &&
    'label' in acf.processing_method
  ) {
    processingMethod = String(
      (acf.processing_method as { label: string }).label,
    ).trim();
  } else if (
    acf.processing_method &&
    typeof acf.processing_method === 'object' &&
    'value' in acf.processing_method
  ) {
    processingMethod = String(
      (acf.processing_method as { value: string }).value,
    ).trim();
  }

  if (!processingMethod) {
    if (categoryName && categoryName !== defaultCategory) {
      processingMethod = categoryName;
    } else if (categoryGroup === 'puree') {
      processingMethod = 'Nước cốt';
    } else if (categoryGroup === 'frozen') {
      processingMethod = 'Trái cây đông lạnh';
    } else if (categoryGroup === 'powder') {
      const lower = name.toLowerCase();
      processingMethod =
        lower.includes('nghiền') || lower.includes('milled')
          ? 'Bột sấy nghiền'
          : 'Bột sấy phun';
    } else {
      processingMethod = 'Trái cây sấy';
    }
  }

  // Chuẩn hóa ngôn ngữ cho processingMethod và sản phẩm theo từng Locale
  if (lang === 'en') {
    const pmLower = processingMethod.toLowerCase();
    if (pmLower.includes('cốt') || pmLower.includes('puree')) {
      processingMethod = 'Puree & Juice';
      defaultCategory = 'Fruit Puree & Concentrates';
      defaultSpecs = 'Brix 12-16% | Aseptic Sterile Processing | 100% Pure';
      defaultApp =
        'Beverage manufacturing, drinking yogurt, ice cream, bakery fillings, syrups';
    } else if (pmLower.includes('phun') || pmLower.includes('spray')) {
      processingMethod = 'Spray-Dried Powder';
      defaultCategory = 'Spray-Dried Fruit Powder';
    } else if (pmLower.includes('nghiền') || pmLower.includes('milled')) {
      processingMethod = 'Milled Powder';
      defaultCategory = 'Milled Fruit Powder';
    } else if (pmLower.includes('thăng hoa') || pmLower.includes('freeze')) {
      processingMethod = 'Freeze-Dried';
      defaultCategory = 'Freeze-Dried Fruit';
    } else if (pmLower.includes('sấy dẻo') || pmLower.includes('soft')) {
      processingMethod = 'Soft-Dried Fruit';
      defaultCategory = 'Soft-Dried Fruit';
    } else if (pmLower.includes('đông lạnh') || pmLower.includes('iqf')) {
      processingMethod = 'IQF Frozen';
      defaultCategory = 'IQF Frozen Fruit';
    } else if (pmLower.includes('sấy') || pmLower.includes('dried')) {
      processingMethod = 'Dried Fruit';
      defaultCategory = 'Dried Fruit';
    }

    if (post.slug === 'san-pham') {
      categoryName = 'Freeze-Dried Fruit';
      defaultSpecs =
        'Moisture upon request | 5-7mm slices | 100% natural, clean-label';
      defaultApp = 'Main applications in food & beverage manufacturing';
    } else if (post.slug === 'thanh-long-do') {
      categoryName =
        categoryGroup === 'puree'
          ? 'Fruit Puree & Juice'
          : 'Freeze-Dried Fruit';
      defaultSpecs =
        'Moisture upon request | 5-7mm slices | 100% natural, clean-label';
      defaultApp = 'Main applications in food & beverage manufacturing';
    } else if (hasVietnameseChars(categoryName)) {
      categoryName = defaultCategory;
    }
  } else if (lang === 'zh') {
    const pmLower = processingMethod.toLowerCase();
    if (pmLower.includes('cốt') || pmLower.includes('puree')) {
      processingMethod = '果浆原汁';
      defaultCategory = '果浆与浓缩原汁';
      defaultSpecs = '糖度 12-16 Brix | 无菌冷灌装 | 100% 原果萃取';
      defaultApp = '主要应用于食品与饮料生产制造';
    } else if (pmLower.includes('phun') || pmLower.includes('spray')) {
      processingMethod = '喷雾干燥粉';
      defaultCategory = '喷雾干燥果粉';
    } else if (pmLower.includes('nghiền') || pmLower.includes('milled')) {
      processingMethod = '超微研磨粉';
      defaultCategory = '超微低温研磨粉';
    } else if (pmLower.includes('thăng hoa') || pmLower.includes('freeze')) {
      processingMethod = '冻干脆片';
      defaultCategory = '精品冻干果品';
    } else if (pmLower.includes('sấy dẻo') || pmLower.includes('soft')) {
      processingMethod = '低温软烤果干';
      defaultCategory = '特色果干果脯';
    } else if (pmLower.includes('đông lạnh') || pmLower.includes('iqf')) {
      processingMethod = 'IQF 冷冻';
      defaultCategory = '冷冻果品';
    } else if (pmLower.includes('sấy') || pmLower.includes('dried')) {
      processingMethod = '果品干制';
      defaultCategory = '精品脱水果品';
    }

    if (post.slug === 'san-pham') {
      categoryName = '精品冻干果品';
      defaultSpecs = '水分按需定制 | 5-7mm 原切片 | 100% 纯天然清洁标签';
      defaultApp = '主要应用于食品与饮料生产制造';
    } else if (post.slug === 'thanh-long-do') {
      categoryName =
        categoryGroup === 'puree' ? '果浆与浓缩原汁' : '精品冻干果品';
      defaultSpecs = '水分按需定制 | 5-7mm 原切片 | 100% 纯天然清洁标签';
      defaultApp = '主要应用于食品与饮料生产制造';
    } else if (hasVietnameseChars(categoryName)) {
      categoryName = defaultCategory;
    }
  }

  // Chuyển đổi tên sản phẩm theo ngôn ngữ đích (ưu tiên ACF từ WordPress, kết hợp bộ chuẩn hóa tên B2B)
  name = localizeProductName({
    viName: name,
    slug: post.slug,
    lang,
    acf,
    categoryGroup,
  });

  const localizedRawSpecs =
    lang === 'en'
      ? acf.specs_en ||
        acf.description_en ||
        acf.excerpt_en ||
        acf.specs ||
        post.excerpt?.rendered ||
        ''
      : lang === 'zh'
        ? acf.specs_zh ||
          acf.description_zh ||
          acf.excerpt_zh ||
          acf.specs ||
          post.excerpt?.rendered ||
          ''
        : acf.specs || post.excerpt?.rendered || '';
  let specs = cleanHtmlEntities(String(localizedRawSpecs));
  if (lang !== 'vi' && hasVietnameseChars(specs)) {
    specs = defaultSpecs;
  }

  const rawApplication = acf.application || acf.applications || '';
  let application = cleanHtmlEntities(rawApplication);
  if (lang === 'vi') {
    application = 'Ứng dụng chính trong sản xuất thực phẩm & đồ uống';
  } else if (hasVietnameseChars(application) || !application) {
    application =
      defaultApp ||
      (lang === 'zh'
        ? '主要应用于食品与饮料生产制造'
        : 'Main applications in food & beverage manufacturing');
  }

  // Chuẩn hóa các thông số kỹ thuật mặc định theo từng ngôn ngữ
  const localizedMoisture =
    lang === 'vi'
      ? acf.moisture && !hasVietnameseChars(acf.moisture)
        ? acf.moisture
        : 'Theo yêu cầu của quý đối tác'
      : lang === 'zh'
        ? '按客户需求定制'
        : "Customized upon partner's request";

  const localizedMesh =
    lang === 'vi'
      ? (acf.mesh || acf.mesh_size) &&
        !hasVietnameseChars(String(acf.mesh || ''))
        ? acf.mesh || acf.mesh_size
        : 'Theo yêu cầu của quý đối tác'
      : lang === 'zh'
        ? '按客户需求定制'
        : "Customized upon partner's request";

  const localizedShelfLife =
    lang === 'vi'
      ? '12 - 24 tháng'
      : lang === 'zh'
        ? '12 - 24 个月'
        : '12 - 24 months';

  const localizedPackaging =
    lang === 'vi'
      ? 'Túi PE, Thùng Carton, Phuy'
      : lang === 'zh'
        ? 'PE袋，瓦楞纸箱，桶装'
        : 'PE bag, Carton box, drum';

  const rawStorage = cleanHtmlEntities(
    String(acf.storage || acf.storage_condition || ''),
  );
  const defaultViPowderStorage =
    categoryGroup === 'powder' || categoryGroup === 'dried'
      ? 'Bảo quản sản phẩm ở nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và đậy kín bao bì sau khi mở.'
      : undefined;
  const localizedStorage =
    lang === 'vi'
      ? rawStorage || defaultViPowderStorage
      : !rawStorage || hasVietnameseChars(rawStorage)
        ? lang === 'zh'
          ? '置于阴凉干燥处，避免阳光直射；开封后请务必密封保存。'
          : 'Store in cool, dry conditions away from direct sunlight. Reseal tightly after opening.'
        : rawStorage;

  const localizedMoq =
    lang === 'vi' ? 'Linh hoạt' : lang === 'zh' ? '灵活起订' : 'Flexible';

  const localizedContentHtml =
    lang === 'en' && acf.content_en?.trim()
      ? sanitizeWordPressHtml(acf.content_en)
      : lang === 'zh' && acf.content_zh?.trim()
        ? sanitizeWordPressHtml(acf.content_zh)
        : sanitizeWordPressHtml(post.content?.rendered);

  return {
    id: post.id,
    slug: post.slug,
    name,
    category: categoryName,
    categoryGroup,
    processingMethod,
    specs: specs || defaultSpecs,
    application: application || defaultApp,
    moisture: localizedMoisture,
    mesh: localizedMesh,
    brix: acf.brix,
    shelfLife: localizedShelfLife,
    packaging: localizedPackaging,
    storage: localizedStorage,
    moq: localizedMoq,
    grade: acf.grade || 'INDUSTRIAL F&B',
    specCode: acf.spec_code || `SPEC-AGRI-${post.slug.toUpperCase()}`,
    pdfUrl: rewriteLocalAssetUrl(pdfUrl),
    image: rewriteLocalAssetUrl(imageUrl),
    isFeatured,
    content: localizedContentHtml || undefined,
  };
}

/**
 * Tùy chọn Fetch:
 * Ở môi trường DEV (npm run dev): cache = 'no-store' để cập nhật NGAY LẬP TỨC khi sửa trên WordPress local.
 * Ở môi trường PROD: ISR revalidate 60 giây kết hợp tag để hỗ trợ xóa cache tức thời qua /api/revalidate.
 */
export const WORDPRESS_REVALIDATE_SECONDS = 60;

function getFetchOptions(
  tags: string[] = ['wordpress', 'products'],
): RequestInit {
  const isDev = process.env.NODE_ENV === 'development';
  const baseOptions: RequestInit = isDev
    ? { cache: 'no-store' }
    : ({
      next: { revalidate: WORDPRESS_REVALIDATE_SECONDS, tags },
    } as RequestInit);

  // Đặt timeout 1.8 giây cho local (tránh nghẽn khi chưa bật LocalWP) và 8 giây cho URL từ xa/tunnel
  const timeoutMs = isLocalHostUrl(getApiBaseUrl()) ? 1800 : 8000;
  return {
    ...baseOptions,
    signal: AbortSignal.timeout(timeoutMs),
  };
}

/**
 * Giải mã JSON an toàn từ WordPress REST API (tự động loại bỏ ký tự ẩn UTF-8 BOM \uFEFF nếu PHP xuất dư)
 */
async function parseWordPressJson<T>(res: Response): Promise<T> {
  const rawText = await res.text();
  const cleanText = rawText.replace(/^\uFEFF/, '').trim();
  return JSON.parse(cleanText) as T;
}

// In-memory cache for discovered working endpoints (prevents 404 waterfall requests)
let cachedProductEndpoint: string | null = null;

/**
 * Gọi API WordPress với cơ chế tự động thử nhiều endpoint (product, products, posts)
 */
async function fetchFromEndpoints(
  pathSuffix: string,
): Promise<Response | null> {
  const now = Date.now();
  if (isHostOffline && now - lastHostCheckTime < OFFLINE_RETRY_INTERVAL_MS) {
    return null;
  }

  const baseUrl = getApiBaseUrl();
  const allEndpoints = ['product', 'products', 'posts'];
  // If we already know which endpoint works, prioritize it first
  const endpoints = cachedProductEndpoint
    ? [
      cachedProductEndpoint,
      ...allEndpoints.filter((ep) => ep !== cachedProductEndpoint),
    ]
    : allEndpoints;

  for (const ep of endpoints) {
    try {
      const url = `${baseUrl}/${ep}${pathSuffix}`;
      const res = await fetch(url, getFetchOptions(['wordpress', 'products']));
      if (res.ok) {
        isHostOffline = false;
        cachedProductEndpoint = ep; // Cache the successful endpoint
        return res;
      }
      // Chỉ thử tiếp endpoint kế tiếp nếu endpoint hiện tại không tồn tại (404)
      if (res.status !== 404) {
        break;
      }
    } catch {
      // Lỗi kết nối mạng hoặc timeout: dừng ngay để không nhân gấp 3 thời gian chờ hoặc rơi nhầm sang /posts
      break;
    }
  }

  // Đánh dấu host đang tạm thời offline để không làm chậm các tiến trình khác
  cachedProductEndpoint = null;
  isHostOffline = true;
  lastHostCheckTime = Date.now();
  return null;
}

/**
 * Lấy toàn bộ danh sách sản phẩm từ WordPress (hỗ trợ tự động phân trang khi > 100 sản phẩm)
 */
export async function getProducts(lang: Locale = 'vi'): Promise<Product[]> {
  try {
    const res = await fetchFromEndpoints('?_embed&per_page=100');

    if (!res) {
      return getFallbackProducts(lang);
    }

    const firstPageData = await parseWordPressJson<WordPressPost[]>(res);
    if (process.env.NODE_ENV === 'development') {
      console.log(
        `\x1b[32m✔ [WordPress API]\x1b[0m Kết nối thành công tới: ${getApiBaseUrl()} (Phản hồi: ${Array.isArray(firstPageData) ? firstPageData.length : 0} bài)`,
      );
    }
    if (!Array.isArray(firstPageData) || firstPageData.length === 0) {
      return getFallbackProducts(lang);
    }

    const allPosts: WordPressPost[] = [...firstPageData];
    const totalPagesHeader = Number(res.headers.get('x-wp-totalpages') || '1');
    const maxPages = Math.min(
      Number.isFinite(totalPagesHeader) && totalPagesHeader > 1
        ? totalPagesHeader
        : 1,
      5,
    );

    if (maxPages > 1) {
      const pageRequests: Promise<WordPressPost[]>[] = [];
      for (let page = 2; page <= maxPages; page++) {
        pageRequests.push(
          fetchFromEndpoints(`?_embed&per_page=100&page=${page}`)
            .then((pageRes) =>
              pageRes ? parseWordPressJson<WordPressPost[]>(pageRes) : [],
            )
            .then((items) => (Array.isArray(items) ? items : []))
            .catch(() => []),
        );
      }
      const extraPages = await Promise.all(pageRequests);
      for (const items of extraPages) {
        allPosts.push(...items);
      }
    }

    const mapped = allPosts.map((post: WordPressPost) =>
      mapWordPressPostToProduct(post, lang),
    );
    const validProducts = mapped.filter((p) => p.slug !== 'hello-world');
    return validProducts.length > 0 ? validProducts : getFallbackProducts(lang);
  } catch {
    return getFallbackProducts(lang);
  }
}

/**
 * Lấy danh sách sản phẩm nổi bật để hiển thị trên trang chủ
 * @param lang Ngôn ngữ hiển thị
 * @param limit Giới hạn số lượng tùy chọn (nếu không truyền sẽ hiển thị toàn bộ sản phẩm được đánh dấu nổi bật)
 */
export async function getFeaturedProducts(
  lang: Locale = 'vi',
  limit?: number,
): Promise<Product[]> {
  const all = await getProducts(lang);
  const featured = all.filter((p) => p.isFeatured);
  if (featured.length > 0) {
    return typeof limit === 'number' ? featured.slice(0, limit) : featured;
  }
  // Nếu chưa có sản phẩm nào được đánh dấu nổi bật trên WordPress,
  // mặc định lấy tối đa 8 sản phẩm đầu tiên để trang chủ luôn có dữ liệu đầy đủ
  return all.slice(0, Math.min(all.length, limit ?? 8));
}

/**
 * Lấy chi tiết một sản phẩm theo slug
 */
export async function getProductBySlug(
  slug: string,
  lang: Locale = 'vi',
): Promise<Product | null> {
  try {
    const res = await fetchFromEndpoints(
      `?_embed&slug=${encodeURIComponent(slug)}`,
    );

    if (res) {
      const data = await parseWordPressJson<WordPressPost[]>(res);
      if (Array.isArray(data) && data.length > 0) {
        return mapWordPressPostToProduct(data[0], lang);
      }
    }
  } catch {
    // Không làm gián đoạn
  }

  // Tìm trong fallback nếu không có trên WordPress hoặc chưa kết nối
  const fallback = getFallbackProducts(lang).find((p) => p.slug === slug);
  return fallback || null;
}

/**
 * Lấy toàn bộ slug sản phẩm để generateStaticParams / Sitemap
 */
export async function getAllProductSlugs(): Promise<string[]> {
  const products = await getProducts();
  return products.map((p) => p.slug);
}

// ─────────────────────────────────────────────────────────────────────────────
// NEWS & EVENTS
// ─────────────────────────────────────────────────────────────────────────────

export interface NewsEvent {
  id: number;
  slug: string;
  lang: string;
  title: string;
  excerpt: string;
  content: string;
  date: string; // ISO 8601
  image: string | null;
  category: string; // "Tin tức" | "Sự kiện" | "Thông báo" | "News" | "Events" | "新闻" etc.
  categories?: string[];
  categorySlugs?: string[];
  isEvent?: boolean;
  isFeatured?: boolean;
  tags: string[];
  // ACF fields
  eventDate?: string; // acf.event_date
  eventLocation?: string; // acf.event_location
  externalUrl?: string; // acf.external_url
  /** False when a Vietnamese-only CMS post has no manual EN/ZH translation */
  isTranslatedForLocale?: boolean;
}

function normalizeForTextCompare(input: string): string {
  return (input || '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim();
}

/**
 * Chuẩn hóa tiêu đề bài viết tin tức/sự kiện:
 * - Giải mã HTML entities & khoảng trắng không ngắt (\u00A0)
 * - Loại bỏ hậu tố SEO trùng lặp như "| Agrihub", "| Agrihub Việt Nam"
 * - Chuẩn hóa khoảng trắng thừa trước dấu câu (ví dụ: "giá rẻ ?" -> "giá rẻ?")
 */
export function normalizeNewsTitle(rawHtmlTitle: string): string {
  if (!rawHtmlTitle) return '';
  return cleanHtmlEntities(rawHtmlTitle)
    .replace(/[\u00A0\s]+/g, ' ')
    .replace(/\s+([?!:;,.])/g, '$1')
    .replace(
      /\s*[|–—-]\s*agrihub(?:\s+(?:việt\s*nam|vietnam|vn))?\s*$/i,
      '',
    )
    .trim();
}

/**
 * Trích xuất đoạn tóm tắt (excerpt) sạch cho thẻ bài viết B2B:
 * - Loại bỏ tình trạng WordPress tự ghép tiêu đề phụ ("1. Tổng quan...") hoặc lặp lại nguyên tiêu đề bài viết ở đầu excerpt
 * - Đảm bảo ngắt câu tự nhiên giữa các đoạn văn và giới hạn độ dài gọn gàng
 */
export function extractCleanNewsExcerpt(
  rawExcerptHtml: string,
  rawContentHtml: string,
  cleanTitle: string,
  maxLength: number = 210,
): string {
  const decodedExcerpt = cleanHtmlEntities(
    (rawExcerptHtml || '').replace(
      /<\/(?:p|div|h[1-6]|li|blockquote)>|<br\s*\/?>/gi,
      ' ',
    ),
  )
    .replace(/\[\s*(?:…|\.\.\.|&hellip;)\s*\]/gi, '…')
    .replace(/[\u00A0\s]+/g, ' ')
    .replace(/\s+([?!:;,.])/g, '$1')
    .trim();

  const titleNorm = normalizeForTextCompare(cleanTitle);
  const excerptNorm = normalizeForTextCompare(decodedExcerpt);
  const titlePrefix = titleNorm.slice(0, Math.min(titleNorm.length, 28));

  const isAutoOrPollutedExcerpt =
    !decodedExcerpt ||
    /\[\s*(?:&hellip;|…|\.\.\.)\s*\]/i.test(rawExcerptHtml || '') ||
    /^\d+[\.\)]\s+/.test(decodedExcerpt) ||
    (titlePrefix.length >= 12 && excerptNorm.startsWith(titlePrefix));

  if (isAutoOrPollutedExcerpt && rawContentHtml) {
    const bodyOnlyHtml = rawContentHtml.replace(
      /<(?:figure|script|style|table|blockquote|ul|ol|h[1-6])\b[^>]*>[\s\S]*?<\/(?:figure|script|style|table|blockquote|ul|ol|h[1-6])>/gi,
      ' ',
    );

    const paragraphRegex = /<p\b[^>]*>([\s\S]*?)<\/p>/gi;
    const collected: string[] = [];
    let totalLen = 0;
    let match: RegExpExecArray | null;

    while ((match = paragraphRegex.exec(bodyOnlyHtml)) !== null) {
      const inner = match[1].replace(/<br\s*\/?>/gi, ' ').trim();
      if (!inner) continue;

      const textWithoutBold = cleanHtmlEntities(
        inner.replace(/<(?:strong|b)\b[^>]*>[\s\S]*?<\/(?:strong|b)>/gi, ''),
      )
        .replace(/[\u00A0\s]+/g, '')
        .trim();

      const pText = cleanHtmlEntities(inner)
        .replace(/[\u00A0\s]+/g, ' ')
        .replace(/\s+([?!:;,.])/g, '$1')
        .trim();

      if (!pText || pText.length < 20) continue;

      // Bỏ qua các đoạn văn thực chất là tiêu đề in đậm toàn bộ (ví dụ: <p><strong>1. Tổng quan...</strong></p>)
      if (textWithoutBold.length === 0 && pText.length < 180) {
        continue;
      }

      // Bỏ qua tiêu đề đánh số ngắn
      if (/^\d+[\.\)]\s+/.test(pText) && pText.length < 100) {
        continue;
      }

      // Bỏ qua đoạn chỉ lặp lại tiêu đề bài viết
      const pNorm = normalizeForTextCompare(pText);
      if (
        titlePrefix.length >= 12 &&
        pNorm.startsWith(titlePrefix) &&
        pNorm.length <= titleNorm.length + 25
      ) {
        continue;
      }

      collected.push(pText);
      totalLen += pText.length;
      if (totalLen >= maxLength) break;
    }

    if (collected.length > 0) {
      const joined = collected.reduce((acc, curr) => {
        if (!acc) return curr;
        const hasEndingPunct = /[.!?…:;]$/.test(acc);
        return `${acc}${hasEndingPunct ? '' : '.'} ${curr}`;
      }, '');

      if (joined.length <= maxLength) {
        return joined;
      }
      const sliced = joined.slice(0, maxLength);
      const lastSpace = sliced.lastIndexOf(' ');
      const cut = lastSpace > maxLength * 0.6 ? sliced.slice(0, lastSpace) : sliced;
      return `${cut.replace(/[,;:\s–—-]+$/, '')}…`;
    }
  }

  // Fallback: làm sạch trực tiếp trên excerpt có sẵn
  let cleaned = decodedExcerpt;
  if (cleanTitle && cleaned.toLowerCase().startsWith(cleanTitle.toLowerCase())) {
    cleaned = cleaned.slice(cleanTitle.length).replace(/^[\s–—\-:|.?!]+/, '').trim();
  }
  if (cleaned.length > maxLength) {
    const sliced = cleaned.slice(0, maxLength);
    const lastSpace = sliced.lastIndexOf(' ');
    const cut = lastSpace > maxLength * 0.6 ? sliced.slice(0, lastSpace) : sliced;
    return `${cut.replace(/[,;:\s–—-]+$/, '')}…`;
  }
  return cleaned;
}

function mapWordPressPostToNewsEvent(
  post: WordPressPost,
  lang: string,
): NewsEvent {
  const acf = (post.acf || {}) as Record<string, string | undefined>;
  const image =
    rewriteLocalAssetUrl(
      post._embedded?.['wp:featuredmedia']?.[0]?.source_url,
    ) ?? null;

  const rawTerms = post._embedded?.['wp:term']?.[0] || [];
  const categoryNames = rawTerms.map((t: { name: string }) =>
    cleanHtmlEntities(t.name || ''),
  );
  const categorySlugs = rawTerms.map((t: { slug: string }) =>
    (t.slug || '').toLowerCase(),
  );

  const rawTags = post._embedded?.['wp:term']?.[1] || [];
  const tags = rawTags.map((t: { name: string }) =>
    cleanHtmlEntities(t.name || ''),
  );
  const tagSlugs = rawTags.map((t: { slug: string }) =>
    (t.slug || '').toLowerCase(),
  );

  const titleLower = (post.title?.rendered || '').toLowerCase();
  const slugLower = (post.slug || '').toLowerCase();

  // 1. Nhận diện Sự Kiện (Event):
  // Hỗ trợ cả trường hợp người dùng gán danh mục cha "Sự Kiện" (slug su-kien)
  // hoặc danh mục con "— Nổi Bật" (slug noi-bat-su-kien), hoặc gắn tag sự kiện, hoặc tiêu đề có chữ sự kiện
  const isEvent =
    categorySlugs.some(
      (s) =>
        s === 'su-kien' ||
        s === 'noi-bat-su-kien' ||
        s.includes('su-kien') ||
        s.includes('event') ||
        s.includes('trien-lam'),
    ) ||
    categoryNames.some((n) => {
      const lower = n.toLowerCase();
      return (
        lower.includes('sự kiện') ||
        lower.includes('su kien') ||
        lower.includes('event') ||
        lower.includes('triển lãm') ||
        lower.includes('hội chợ') ||
        lower.includes('活动')
      );
    }) ||
    tagSlugs.some(
      (s) =>
        s.includes('su-kien') || s.includes('event') || s.includes('trien-lam'),
    ) ||
    tags.some((t) => {
      const lower = t.toLowerCase();
      return (
        lower.includes('sự kiện') ||
        lower.includes('event') ||
        lower.includes('triển lãm') ||
        lower.includes('hội chợ')
      );
    }) ||
    slugLower.includes('su-kien') ||
    slugLower.includes('trien-lam') ||
    titleLower.includes('su kien') ||
    titleLower.includes('sự kiện') ||
    Boolean(acf.event_date);

  // 2. Nhận diện Nổi Bật (Featured):
  // Bất kỳ danh mục nào là "Nổi Bật", slug "noi-bat-su-kien", "noi-bat", tag nổi bật, v.v.
  const isFeatured =
    categorySlugs.some(
      (s) =>
        s === 'noi-bat' ||
        s === 'noi-bat-su-kien' ||
        s === 'noi-bat-tin-tuc' ||
        s.includes('noi-bat') ||
        s.includes('featured'),
    ) ||
    categoryNames.some((n) => {
      const lower = n.toLowerCase();
      return (
        lower.includes('nổi bật') ||
        lower.includes('noi bat') ||
        lower.includes('featured') ||
        lower.includes('精选')
      );
    }) ||
    tagSlugs.some((s) => s.includes('noi-bat') || s.includes('featured')) ||
    tags.some((t) => {
      const lower = t.toLowerCase();
      return lower.includes('nổi bật') || lower.includes('featured');
    }) ||
    slugLower.includes('noi-bat') ||
    titleLower.includes('noi bat') ||
    titleLower.includes('nổi bật');

  // 3. Chuẩn hóa tên nhãn danh mục (Category Badge):
  // Nếu là sự kiện, hiển thị badge đúng theo ngôn ngữ ("Sự kiện" / "Events" / "活动")
  // Nếu là tin tức, hiển thị badge đúng theo ngôn ngữ ("Tin tức" / "News" / "新闻")
  let displayCategory = '';
  if (isEvent) {
    if (lang === 'en') {
      displayCategory = 'Events';
    } else if (lang === 'zh') {
      displayCategory = '活动';
    } else {
      const eventTerm = categoryNames.find((n) => {
        const lower = n.toLowerCase();
        return (
          lower.includes('sự kiện') ||
          lower.includes('event') ||
          lower.includes('triển lãm')
        );
      });
      displayCategory = eventTerm || 'Sự kiện';
    }
  } else {
    const rawNewsTerm = categoryNames.find((n) => {
      const lower = n.toLowerCase();
      return (
        (lower.includes('tin') && !lower.includes('nổi bật')) ||
        lower.includes('news') ||
        lower.includes('thông báo') ||
        lower.includes('announcement') ||
        lower.includes('新闻') ||
        lower.includes('公告')
      );
    });
    const candidateTerm =
      rawNewsTerm ||
      (categoryNames.length > 0 &&
        !categoryNames[0].toLowerCase().includes('nổi bật')
        ? categoryNames[0]
        : '');

    const candLower = candidateTerm.toLowerCase();
    if (lang === 'en') {
      if (candLower.includes('thông báo') || candLower.includes('announcement')) {
        displayCategory = 'Announcement';
      } else if (!candidateTerm || hasVietnameseChars(candidateTerm)) {
        displayCategory = 'News';
      } else {
        displayCategory = candidateTerm;
      }
    } else if (lang === 'zh') {
      if (candLower.includes('thông báo') || candLower.includes('公告')) {
        displayCategory = '公告';
      } else if (!candidateTerm || hasVietnameseChars(candidateTerm)) {
        displayCategory = '新闻';
      } else {
        displayCategory = candidateTerm;
      }
    } else {
      displayCategory = candidateTerm || 'Tin tức';
    }
  }

  const baseTitle = normalizeNewsTitle(post.title?.rendered ?? '');
  const baseContent = sanitizeWordPressHtml(post.content?.rendered);
  const baseExcerpt = extractCleanNewsExcerpt(
    post.excerpt?.rendered ?? '',
    baseContent,
    baseTitle,
  );

  let finalTitle = baseTitle;
  let finalExcerpt = baseExcerpt;
  let finalContent = baseContent;
  let finalEventDate = acf.event_date || undefined;
  let finalEventLocation = acf.event_location || undefined;
  let isTranslatedForLocale = true;

  if (lang === 'en' || lang === 'zh') {
    const acfTitle = (lang === 'en' ? acf.title_en : acf.title_zh)?.trim();
    const acfExcerpt = (
      lang === 'en' ? acf.excerpt_en : acf.excerpt_zh
    )?.trim();
    const acfContent = (
      lang === 'en' ? acf.content_en : acf.content_zh
    )?.trim();
    const acfLocation = (
      lang === 'en' ? acf.event_location_en : acf.event_location_zh
    )?.trim();

    if (acfTitle || acfContent) {
      // Priority 1: Manual WordPress ACF translation fields
      finalTitle = acfTitle ? normalizeNewsTitle(acfTitle) : baseTitle;
      finalContent = acfContent
        ? sanitizeWordPressHtml(acfContent)
        : baseContent;
      finalExcerpt = acfExcerpt
        ? extractCleanNewsExcerpt(acfExcerpt, finalContent, finalTitle)
        : extractCleanNewsExcerpt('', finalContent, finalTitle);
      if (acfLocation) {
        finalEventLocation = cleanHtmlEntities(acfLocation);
      }
      isTranslatedForLocale = true;
    } else {
      // Priority 2: Curated EN/ZH static translation map for live CMS posts
      const curated = getCuratedNewsTranslation(post.slug, lang);
      if (curated) {
        finalTitle = curated.title;
        finalExcerpt = curated.excerpt;
        finalContent = sanitizeWordPressHtml(curated.content);
        if (curated.category) {
          displayCategory = curated.category;
        }
        if (!finalEventDate && curated.eventDate) {
          finalEventDate = curated.eventDate;
        }
        if (!finalEventLocation && curated.eventLocation) {
          finalEventLocation = curated.eventLocation;
        }
        isTranslatedForLocale = true;
      } else {
        // Priority 3: Check if CMS post itself is already written in target locale
        isTranslatedForLocale = !hasVietnameseChars(baseTitle);
      }
    }
  }

  if (
    lang === 'vi' &&
    post.slug ===
      'agrihub-tham-du-hoi-nghi-ket-noi-giao-thuong-viet-nam-campuchia-tai-svay-rieng'
  ) {
    if (!finalEventDate) finalEventDate = '2025-08-27';
    if (!finalEventLocation) finalEventLocation = 'Tỉnh Svay Rieng, Campuchia';
  }

  return {
    id: post.id,
    slug: post.slug,
    lang,
    title: finalTitle,
    excerpt: finalExcerpt,
    content: finalContent,
    date: (post.date as string) ?? '',
    image,
    category: displayCategory,
    categories: categoryNames,
    categorySlugs,
    isEvent,
    isFeatured,
    tags,
    eventDate: finalEventDate,
    eventLocation: finalEventLocation,
    externalUrl: acf.external_url || undefined,
    isTranslatedForLocale,
  };
}

// ── Fallback data ─────────────────────────────────────────────────────────────

export const FALLBACK_NEWS_VI: NewsEvent[] = [
  {
    id: 1001,
    slug: 'agrihub-tham-gia-vietnam-foodexpo-2025',
    lang: 'vi',
    title: 'Agrihub Vietnam tham gia Vietnam Foodexpo 2025 tại SECC',
    excerpt:
      'Agrihub Vietnam sẽ có mặt tại Vietnam Foodexpo 2025 (19–22/11/2025) tại SECC TP. HCM với gian hàng trưng bày bột trái cây, trái cây sấy thăng hoa và nước cốt xuất khẩu.',
    content:
      '<p>Agrihub Vietnam xác nhận tham gia <strong>Vietnam Foodexpo 2025</strong> – triển lãm thực phẩm và đồ uống hàng đầu Đông Nam Á, diễn ra từ ngày 19 đến 22 tháng 11 năm 2025 tại <strong>Trung tâm Hội chợ và Triển lãm Sài Gòn (SECC)</strong>, TP. Hồ Chí Minh.</p><h2>Sản phẩm trưng bày</h2><p>Gian hàng Agrihub sẽ giới thiệu các nguyên liệu xuất khẩu chủ lực: bột thanh long đỏ, xoài sấy thăng hoa, nước cốt chanh dây vô trùng và nhiều sản phẩm chế biến khác đạt chuẩn quốc tế.</p><p>Đây là cơ hội để các nhà nhập khẩu, nhà máy F&B và đối tác phân phối gặp gỡ trực tiếp đội ngũ kỹ thuật và thương mại của chúng tôi, nhận mẫu thử và thảo luận về điều kiện hợp tác.</p><p>Vui lòng liên hệ trước để đặt lịch hẹn riêng tại gian hàng.</p>',
    date: '2025-11-01T00:00:00',
    image: null,
    category: 'Sự kiện',
    tags: ['triển lãm', 'foodexpo', 'xuất khẩu', 'nổi bật'],
    eventDate: '2025-11-19 – 2025-11-22',
    eventLocation: 'SECC, TP. Hồ Chí Minh',
  },
  {
    id: 1002,
    slug: 'agrihub-xuat-khau-bot-trai-cay-sang-trung-dong',
    lang: 'vi',
    title: 'Agrihub mở rộng xuất khẩu bột trái cây sang thị trường Trung Đông',
    excerpt:
      'Lô hàng bột thanh long và bột xoài đầu tiên từ Agrihub đã được giao thành công đến UAE, mở ra chuỗi cung ứng ổn định cho các nhà sản xuất thực phẩm chức năng tại khu vực Trung Đông.',
    content:
      '<p>Agrihub Vietnam vừa hoàn thành lô giao hàng đầu tiên gồm <strong>bột thanh long đỏ sấy phun</strong> và <strong>bột xoài sấy lạnh</strong> đến các đối tác tại UAE, đánh dấu bước tiến quan trọng trong chiến lược mở rộng thị trường Trung Đông.</p><h2>Tiêu chuẩn đặc biệt cho thị trường Halal</h2><p>Toàn bộ lô hàng xuất khẩu đáp ứng tiêu chuẩn Halal, không chất phụ gia, không gluten và đạt chứng nhận vệ sinh an toàn thực phẩm theo quy định nhập khẩu của UAE.</p><p>Mỗi lô đều kèm theo Chứng nhận Phân tích (COA) đầy đủ với kết quả kiểm nghiệm vi sinh, kim loại nặng và dư lượng thuốc bảo vệ thực vật từ phòng lab độc lập.</p><p>Chúng tôi đang tiếp nhận yêu cầu mẫu thử từ các nhà nhập khẩu và nhà máy tại Saudi Arabia, Qatar và Ai Cập. Liên hệ bộ phận xuất khẩu để được hỗ trợ.</p>',
    date: '2025-10-15T00:00:00',
    image: null,
    category: 'Tin tức',
    tags: ['xuất khẩu', 'trung đông', 'uae', 'halal'],
  },
  {
    id: 1003,
    slug: 'chung-nhan-halal-mo-rong-thi-truong-xuat-khau',
    lang: 'vi',
    title: 'Agrihub đạt chứng nhận Halal – Mở rộng thị trường xuất khẩu Muslim',
    excerpt:
      'Agrihub Vietnam vừa nhận chứng nhận Halal cho dòng sản phẩm bột trái cây và nước cốt, mở ra cơ hội thâm nhập sâu vào 57 quốc gia thành viên OIC với tổng dân số hơn 1,8 tỷ người tiêu dùng.',
    content:
      '<p>Agrihub Vietnam chính thức thông báo đã hoàn thành quá trình kiểm tra và đạt <strong>Chứng nhận Halal</strong> cho toàn bộ dòng sản phẩm nguyên liệu chế biến, bao gồm bột trái cây sấy phun, bột trái cây sấy lạnh và nước cốt nguyên chất đóng gói vô trùng.</p><h2>Ý nghĩa chiến lược</h2><p>Chứng nhận này không chỉ xác nhận sản phẩm đáp ứng tiêu chuẩn thực phẩm Hồi giáo mà còn là yêu cầu bắt buộc để tiếp cận các thị trường tại Trung Đông, Bắc Phi và Đông Nam Á (Malaysia, Indonesia).</p><p>Kèm theo chứng nhận Halal, toàn bộ quy trình chế biến tại nhà máy đã được kiểm định lại, bảo đảm không có sự lây nhiễm chéo với các thành phần không được phép.</p><p>Liên hệ ngay để nhận bản sao chứng nhận Halal và bộ hồ sơ kỹ thuật đầy đủ phục vụ quy trình nhập khẩu của quý đối tác.</p>',
    date: '2025-09-20T00:00:00',
    image: null,
    category: 'Thông báo',
    tags: ['halal', 'chứng nhận', 'xuất khẩu', 'trung đông'],
  },
  {
    id: 1004,
    slug: 'agrihub-trien-lam-thaifex-anuga-asia-2025',
    lang: 'vi',
    title: 'Agrihub tham gia Triển lãm Quốc tế THAIFEX - Anuga Asia 2025',
    excerpt:
      'Agrihub xúc tiến thương mại nông sản chế biến sâu, kết nối chuỗi cung ứng bột trái cây và trái cây sấy thăng hoa tới các đối tác F&B toàn cầu tại Bangkok.',
    content:
      '<p>Agrihub Vietnam vinh dự góp mặt tại <strong>THAIFEX - Anuga Asia 2025</strong>, hội chợ thương mại thực phẩm và đồ uống quy mô hàng đầu châu Á tổ chức tại Bangkok, Thái Lan từ ngày 27 đến 31 tháng 5 năm 2025.</p><h2>Kết nối giao thương quốc tế</h2><p>Tại triển lãm lần này, Agrihub giới thiệu các giải pháp nguyên liệu OEM/ODM chuẩn công nghiệp cho các dòng bột hòa tan, sinh tố trái cây cô đặc và trái cây sấy thăng hoa ăn liền không phụ gia.</p><p>Sự kiện là cầu nối giúp Agrihub mở rộng hợp tác với các tập đoàn F&B đa quốc gia từ Nhật Bản, Hàn Quốc, châu Âu và Bắc Mỹ.</p>',
    date: '2025-05-10T00:00:00',
    image: null,
    category: 'Sự kiện',
    tags: ['triển lãm', 'thaifex', 'hội chợ quốc tế', 'nổi bật'],
    eventDate: '2025-05-27 – 2025-05-31',
    eventLocation: 'IMPACT Muang Thong Thani, Bangkok, Thái Lan',
  },
  {
    id: 1005,
    slug: 'agrihub-ket-noi-giao-thuong-gulfood-dubai-2026',
    lang: 'vi',
    title: 'Agrihub xúc tiến thương mại tại Triển lãm Gulfood Dubai 2026',
    excerpt:
      'Giới thiệu các dòng sản phẩm đạt chuẩn quốc tế Halal và ISO 22000, mở rộng hợp tác xuất khẩu nông sản chế biến sang thị trường Trung Đông và Bắc Phi.',
    content:
      '<p>Agrihub Vietnam tiếp tục hành trình vươn tầm thế giới tại <strong>Gulfood Dubai 2026</strong> – triển lãm thường niên lớn nhất thế giới về thực phẩm và đồ uống diễn ra tại Dubai World Trade Centre (DWTC).</p><h2>Giải pháp nông sản nhiệt đới đạt chuẩn Halal</h2><p>Với lợi thế vùng nguyên liệu nhiệt đới trù phú cùng công nghệ chế biến sấy phun và cấp đông vô trùng đạt chứng nhận Halal, Agrihub mang đến các giải pháp nguyên liệu cốt lõi đáp ứng các tiêu chuẩn khắt khe nhất của thị trường Trung Đông (GCC).</p><p>Kính mời quý đối tác ghé thăm gian hàng hoặc liên hệ đặt lịch tư vấn trực tiếp.</p>',
    date: '2026-01-15T00:00:00',
    image: null,
    category: 'Sự kiện',
    tags: ['triển lãm', 'gulfood', 'trung đông', 'halal', 'nổi bật'],
    eventDate: '2026-02-17 – 2026-02-21',
    eventLocation: 'Dubai World Trade Centre (DWTC), UAE',
  },
  {
    id: 1006,
    slug: 'chuan-hoa-ho-so-coa-va-kiem-soat-chat-luong-lo-hang-b2b',
    lang: 'vi',
    title: 'Chuẩn hóa hồ sơ kiểm nghiệm COA và truy xuất nguồn gốc từng lô hàng B2B',
    excerpt:
      'Mỗi lô nguyên liệu bột trái cây, trái cây sấy và nước cốt xuất xưởng từ Agrihub đều đính kèm hồ sơ COA kiểm soát chỉ tiêu hóa lý, vi sinh và an toàn thực phẩm theo chuẩn ISO 22000 và HACCP.',
    content:
      '<p>Nhằm đáp ứng quy trình thẩm định nhà cung cấp khắt khe của các nhà máy thực phẩm – đồ uống và đối tác nhập khẩu, <strong>Agrihub Vietnam</strong> áp dụng quy trình kiểm soát chất lượng đồng bộ trên từng lô sản xuất.</p><h2>Minh bạch hồ sơ kỹ thuật</h2><p>Toàn bộ lô hàng đều đi kèm Chứng nhận Phân tích (COA), Bảng thông số kỹ thuật (TDS) và chứng từ xuất khẩu theo yêu cầu thị trường đích, giúp bộ phận QA/QC và R&D của đối tác rút ngắn thời gian nghiệm thu nguyên liệu đầu vào.</p>',
    date: '2025-08-12T00:00:00',
    image: null,
    category: 'Tin tức',
    tags: ['chất lượng', 'coa', 'iso 22000', 'haccp', 'nổi bật'],
  },
];

export const FALLBACK_NEWS_EN: NewsEvent[] = [
  {
    id: 1001,
    slug: 'agrihub-at-vietnam-foodexpo-2025',
    lang: 'en',
    title: 'Agrihub Vietnam at Vietnam Foodexpo 2025 – SECC, Ho Chi Minh City',
    excerpt:
      'Agrihub Vietnam will exhibit at Vietnam Foodexpo 2025 (Nov 19–22, 2025) at SECC, Ho Chi Minh City, showcasing export-grade fruit powders, freeze-dried fruits, and aseptic purees.',
    content:
      "<p>Agrihub Vietnam confirms its participation in <strong>Vietnam Foodexpo 2025</strong> – Southeast Asia's premier food and beverage exhibition, running from November 19 to 22, 2025 at the <strong>Saigon Exhibition and Convention Center (SECC)</strong>, Ho Chi Minh City.</p><h2>Products on Display</h2><p>Our booth will feature key export ingredients: Red Dragon Fruit Powder, Freeze-Dried Mango Slices, Seedless Passion Fruit Puree, and other internationally certified processed ingredients.</p><p>This is a prime opportunity for importers, F&B manufacturers, and distribution partners to meet our technical and commercial team, collect samples, and discuss partnership terms in person.</p><p>Please contact us in advance to schedule a private booth meeting.</p>",
    date: '2025-11-01T00:00:00',
    image: null,
    category: 'Events',
    tags: ['trade show', 'foodexpo', 'export', 'featured'],
    eventDate: '2025-11-19 – 2025-11-22',
    eventLocation: 'SECC, Ho Chi Minh City',
  },
  {
    id: 1002,
    slug: 'agrihub-exports-fruit-powder-to-middle-east',
    lang: 'en',
    title: 'Agrihub Expands Fruit Powder Exports to the Middle East',
    excerpt:
      "The first commercial shipments of Agrihub's Dragon Fruit Powder and Mango Powder have been successfully delivered to UAE partners, establishing a reliable supply chain for functional food manufacturers in the region.",
    content:
      '<p>Agrihub Vietnam has completed its first commercial export shipment of <strong>Spray-Dried Red Dragon Fruit Powder</strong> and <strong>Freeze-Dried Mango Powder</strong> to partners in the UAE, marking a significant milestone in our Middle East market expansion strategy.</p><h2>Halal-Compliant Standards</h2><p>All export batches meet Halal standards, are free from additives and gluten, and comply with UAE food import regulations.</p><p>Each shipment is accompanied by a full Certificate of Analysis (COA) with results for microbiological testing, heavy metals, and pesticide residues from an independent laboratory.</p><p>We are now accepting sample requests from importers and manufacturers in Saudi Arabia, Qatar, and Egypt. Contact our export desk for assistance.</p>',
    date: '2025-10-15T00:00:00',
    image: null,
    category: 'News',
    tags: ['export', 'middle east', 'uae', 'halal'],
  },
  {
    id: 1003,
    slug: 'halal-certification-expands-export-markets',
    lang: 'en',
    title:
      'Agrihub Achieves Halal Certification – Opening Muslim-Market Export Channels',
    excerpt:
      'Agrihub Vietnam has received Halal certification for its fruit powder and puree product lines, opening access to 57 OIC member countries with a combined Muslim consumer base of over 1.8 billion people.',
    content:
      '<p>Agrihub Vietnam officially announces the successful completion of inspection and the award of <strong>Halal Certification</strong> for its full range of processed ingredient products, including spray-dried fruit powders, freeze-dried fruit powders, and aseptic packaged fruit purees.</p><h2>Strategic Significance</h2><p>This certification not only confirms that our products meet Islamic dietary standards but is also a mandatory requirement for accessing markets in the Middle East, North Africa, and Southeast Asia (Malaysia, Indonesia).</p><p>In conjunction with the Halal certification, our entire factory processing workflow has been re-inspected to ensure zero cross-contamination with prohibited ingredients.</p><p>Contact us now to receive a copy of the Halal certificate and full technical documentation to support your import process.</p>',
    date: '2025-09-20T00:00:00',
    image: null,
    category: 'Announcement',
    tags: ['halal', 'certification', 'export', 'middle east'],
  },
  {
    id: 1004,
    slug: 'agrihub-thaifex-anuga-asia-2025',
    lang: 'en',
    title: 'Agrihub Vietnam at THAIFEX - Anuga Asia 2025 Trade Fair',
    excerpt:
      'Showcasing tropical spray-dried fruit powders, freeze-dried fruits, and aseptic purees to international F&B manufacturers and buyers in Bangkok.',
    content:
      '<p>Agrihub Vietnam is proud to exhibit at <strong>THAIFEX - Anuga Asia 2025</strong>, Asia’s premier food and beverage trade exhibition held in Bangkok, Thailand from May 27 to 31, 2025.</p><h2>Global Trade Partnerships</h2><p>Agrihub presents industrial OEM/ODM ingredient solutions for instant fruit powders, concentrated purees, and clean-label freeze-dried fruits without artificial additives.</p><p>We warmly invite international importers and processors to meet our export team at our exhibition stand.</p>',
    date: '2025-05-10T00:00:00',
    image: null,
    category: 'Events',
    tags: ['trade show', 'thaifex', 'export', 'featured'],
    eventDate: '2025-05-27 – 2025-05-31',
    eventLocation: 'IMPACT Muang Thong Thani, Bangkok, Thailand',
  },
  {
    id: 1005,
    slug: 'agrihub-gulfood-dubai-2026',
    lang: 'en',
    title: 'Agrihub Connects with Global Buyers at Gulfood Dubai 2026',
    excerpt:
      'Expanding halal-certified fruit powders and freeze-dried ingredients across Middle Eastern and North African food industry networks.',
    content:
      '<p>Agrihub Vietnam joins the world’s leading F&B trade gathering at <strong>Gulfood Dubai 2026</strong> at the Dubai World Trade Centre (DWTC).</p><h2>Halal-Certified Tropical Solutions</h2><p>Featuring certified spray-dried passion fruit, freeze-dried mango, and red dragon fruit powder, Agrihub delivers premium raw materials complying with strict Gulf region import standards.</p>',
    date: '2026-01-15T00:00:00',
    image: null,
    category: 'Events',
    tags: ['trade show', 'gulfood', 'export', 'halal', 'featured'],
    eventDate: '2026-02-17 – 2026-02-21',
    eventLocation: 'Dubai World Trade Centre (DWTC), UAE',
  },
  {
    id: 1006,
    slug: 'standardizing-batch-coa-and-b2b-quality-traceability',
    lang: 'en',
    title: 'Standardizing Batch-Level COA Verification and Traceability for F&B Buyers',
    excerpt:
      'Every commercial shipment of Agrihub fruit powders, freeze-dried fruits, and purees includes batch-specific COA documentation covering physicochemical and food safety parameters under ISO 22000 and HACCP.',
    content:
      '<p>To streamline supplier qualification for industrial F&B processors and global importers, <strong>Agrihub Vietnam</strong> maintains strict batch-level quality verification across all processed fruit ingredient lines.</p><h2>Complete Technical Documentation</h2><p>Each commercial batch is accompanied by a Certificate of Analysis (COA), Technical Data Sheet (TDS), and export compliance dossiers tailored to destination market regulations.</p>',
    date: '2025-08-12T00:00:00',
    image: null,
    category: 'News',
    tags: ['quality', 'coa', 'iso 22000', 'haccp', 'featured'],
  },
];

export const FALLBACK_NEWS_ZH: NewsEvent[] = [
  {
    id: 1001,
    slug: 'agrihub-canjia-vietnam-foodexpo-2025',
    lang: 'zh',
    title: 'Agrihub越南参展Vietnam Foodexpo 2025 – 胡志明市SECC',
    excerpt:
      'Agrihub Vietnam将参加2025年越南食品博览会（2025年11月19-22日），在胡志明市SECC展示出口级果粉、冻干果干及无菌果浆等拳头产品。',
    content:
      '<p>Agrihub Vietnam正式确认参加<strong>Vietnam Foodexpo 2025</strong> —— 东南亚顶级食品饮料展览会，展期为2025年11月19日至22日，举办地点为<strong>西贡展览和会议中心（SECC）</strong>，胡志明市。</p><h2>展出产品</h2><p>Agrihub展台将重点展示以下核心出口原料：红心火龙果原粉、冻干芒果脆片、无籽百香果原浆及其他通过国际认证的深加工产品。</p><p>这是进口商、食品饮料工厂及渠道分销伙伴与我们技术和商务团队面对面交流、领取样品、洽谈合作条款的绝佳机会。</p><p>请提前联系我们，以便安排展台专属会议时间。</p>',
    date: '2025-11-01T00:00:00',
    image: null,
    category: '活动',
    tags: ['展会', '食品博览会', '出口', '精选'],
    eventDate: '2025-11-19 – 2025-11-22',
    eventLocation: '胡志明市SECC',
  },
  {
    id: 1002,
    slug: 'agrihub-chukou-guofen-dao-zhongdong',
    lang: 'zh',
    title: 'Agrihub扩大果粉出口至中东市场',
    excerpt:
      'Agrihub的首批红心火龙果粉和芒果粉商业货物已成功交付至阿联酋合作伙伴，为中东地区功能食品制造商建立了稳定的供应链。',
    content:
      '<p>Agrihub Vietnam已完成首批<strong>喷雾干燥红心火龙果原粉</strong>和<strong>冻干芒果粉</strong>出口至阿联酋合作伙伴的商业交货，标志着我们在中东市场扩张战略中迈出了重要一步。</p><h2>符合清真标准</h2><p>所有出口批次均符合清真标准，不含添加剂和麸质，并符合阿联酋食品进口法规。</p><p>每批货物均附有完整的分析证书（COA），包含来自独立实验室的微生物检测、重金属和农药残留检测结果。</p><p>我们现正接受来自沙特阿拉伯、卡塔尔和埃及的进口商和制造商的样品请求。请联系我们的出口部门获取协助。</p>',
    date: '2025-10-15T00:00:00',
    image: null,
    category: '新闻',
    tags: ['出口', '中东', '阿联酋', '清真'],
  },
  {
    id: 1003,
    slug: 'qingzhen-renzheng-kuozhan-chukou-shichang',
    lang: 'zh',
    title: 'Agrihub获得清真认证 – 开拓穆斯林市场出口渠道',
    excerpt:
      'Agrihub Vietnam的果粉和果浆产品线已获得清真认证，开放进入57个伊斯兰合作组织成员国市场，覆盖逾18亿穆斯林消费者。',
    content:
      '<p>Agrihub Vietnam正式宣布，已成功完成检验审核并获得全线深加工原料产品的<strong>清真认证（Halal Certification）</strong>，涵盖喷雾干燥果粉、冻干果粉及无菌包装果浆原汁。</p><h2>战略意义</h2><p>该认证不仅证实我们的产品符合伊斯兰饮食标准，也是进入中东、北非及东南亚（马来西亚、印度尼西亚）市场的强制性要求。</p><p>配合清真认证的获取，我们工厂的全部生产流程已重新接受审查，确保与禁用成分零交叉污染。</p><p>立即联系我们，获取清真证书副本及完整技术文件，以支持贵方的进口流程。</p>',
    date: '2025-09-20T00:00:00',
    image: null,
    category: '公告',
    tags: ['清真', '认证', '出口', '中东'],
  },
  {
    id: 1004,
    slug: 'agrihub-thaifex-anuga-asia-2025',
    lang: 'zh',
    title: 'Agrihub参展2025泰国亚洲世界食品博览会（THAIFEX - Anuga Asia）',
    excerpt:
      'Agrihub携出口级热带果粉、冻干水果及无菌原浆亮相，拓展全球食品饮料供应链。',
    content:
      '<p>Agrihub Vietnam参展亚洲知名食品饮料贸易盛会 <strong>THAIFEX - Anuga Asia 2025</strong>（泰国曼谷）。</p><h2>全球贸易对接</h2><p>Agrihub在展会中提供符合工业标准的定制OEM/ODM原料解决方案，欢迎全球采购商与我们深入洽谈合作。</p>',
    date: '2025-05-10T00:00:00',
    image: null,
    category: '活动',
    tags: ['展会', 'thaifex', '出口', '精选'],
    eventDate: '2025-05-27 – 2025-05-31',
    eventLocation: '泰国曼谷 IMPACT 展览中心',
  },
  {
    id: 1005,
    slug: 'agrihub-gulfood-dubai-2026',
    lang: 'zh',
    title: 'Agrihub亮相迪拜海湾食品展（Gulfood Dubai 2026）',
    excerpt:
      '展示全线符合清真（Halal）标准的深加工果粉与原浆原料，深耕中东及北非高品质市场。',
    content:
      '<p>Agrihub Vietnam亮相迪拜世界贸易中心举办的 <strong>Gulfood Dubai 2026</strong> 国际食品展，展示优质热带果粉与原浆。</p>',
    date: '2026-01-15T00:00:00',
    image: null,
    category: '活动',
    tags: ['展会', 'gulfood', '清真', '出口', '精选'],
    eventDate: '2026-02-17 – 2026-02-21',
    eventLocation: '阿联酋迪拜世界贸易中心（DWTC）',
  },
  {
    id: 1006,
    slug: 'biaozhunhua-pici-coa-yu-b2b-zhiliang-suyuan',
    lang: 'zh',
    title: '完善逐批次COA检测报告与B2B原料全程溯源体系',
    excerpt:
      'Agrihub出厂的每一批次果粉、冻干果干及原果浆均随附逐批COA分析证书，严格覆盖理化、微生物及食品安全指标，符合ISO 22000与HACCP标准。',
    content:
      '<p>为配合食品饮料制造工厂及国际进口商严格的供应商准入审核，<strong>Agrihub Vietnam</strong>在全线深加工原料生产中执行标准化的逐批次质检流程。</p><h2>完备的技术合规文件</h2><p>每批商业货物均提供完整的分析证书（COA）、技术规格书（TDS）及出口通关单证，助力合作方品控与研发团队高效完成来料验收。</p>',
    date: '2025-08-12T00:00:00',
    image: null,
    category: '新闻',
    tags: ['品质', 'coa', 'iso 22000', 'haccp', '精选'],
  },
];

function getFallbackNews(lang: string): NewsEvent[] {
  if (lang === 'en') return FALLBACK_NEWS_EN;
  if (lang === 'zh') return FALLBACK_NEWS_ZH;
  return FALLBACK_NEWS_VI;
}

// Manage news host offline state separately to avoid interfering with products
let isNewsHostOffline = false;
let lastNewsHostCheckTime = 0;
let cachedNewsEndpoint: string | null = null;

async function fetchNewsFromEndpoints(
  pathSuffix: string,
): Promise<Response | null> {
  const now = Date.now();
  if (
    isNewsHostOffline &&
    now - lastNewsHostCheckTime < OFFLINE_RETRY_INTERVAL_MS
  ) {
    return null;
  }

  const baseUrl = getApiBaseUrl();
  const allEndpoints = ['news_events', 'news_event', 'posts'];
  // If we already know which endpoint works, prioritize it first
  const endpoints = cachedNewsEndpoint
    ? [
      cachedNewsEndpoint,
      ...allEndpoints.filter((ep) => ep !== cachedNewsEndpoint),
    ]
    : allEndpoints;

  for (const ep of endpoints) {
    try {
      const url = `${baseUrl}/${ep}${pathSuffix}`;
      const res = await fetch(url, getFetchOptions(['wordpress', 'news']));
      if (res.ok) {
        isNewsHostOffline = false;
        cachedNewsEndpoint = ep; // Cache the successful endpoint
        return res;
      }
      if (res.status !== 404) {
        break;
      }
    } catch {
      // Lỗi kết nối mạng hoặc timeout: dừng ngay tránh nhân gấp 3 thời gian chờ
      break;
    }
  }

  cachedNewsEndpoint = null;
  isNewsHostOffline = true;
  lastNewsHostCheckTime = Date.now();
  return null;
}

/**
 * Lấy toàn bộ danh sách bài viết tin tức & sự kiện từ WordPress
 */
export async function getNewsEvents(lang: string = 'vi'): Promise<NewsEvent[]> {
  try {
    const res = await fetchNewsFromEndpoints('?_embed&per_page=50');

    if (!res) {
      return getFallbackNews(lang);
    }

    const data = await parseWordPressJson<WordPressPost[]>(res);
    if (!Array.isArray(data) || data.length === 0) {
      return getFallbackNews(lang);
    }

    const mapped = data.map((post: WordPressPost) =>
      mapWordPressPostToNewsEvent(post, lang),
    );
    const valid = mapped.filter(
      (n) =>
        n.slug !== 'hello-world' &&
        (lang === 'vi' || n.isTranslatedForLocale !== false),
    );
    return valid.length > 0 ? valid : getFallbackNews(lang);
  } catch {
    return getFallbackNews(lang);
  }
}

/**
 * Lấy chi tiết bài viết tin tức/sự kiện theo slug
 */
export async function getNewsEventBySlug(
  slug: string,
  lang: string = 'vi',
): Promise<NewsEvent | null> {
  try {
    const res = await fetchNewsFromEndpoints(
      `?_embed&slug=${encodeURIComponent(slug)}`,
    );

    if (res) {
      const data = await parseWordPressJson<WordPressPost[]>(res);
      if (Array.isArray(data) && data.length > 0) {
        return mapWordPressPostToNewsEvent(data[0], lang);
      }
    }
  } catch {
    // Fallthrough to local lookup
  }

  const fallback = getFallbackNews(lang).find((n) => n.slug === slug);
  return fallback || null;
}

/**
 * Lấy toàn bộ slug tin tức/sự kiện để generateStaticParams / Sitemap
 */
export async function getAllNewsEventSlugs(): Promise<string[]> {
  const [vi, en, zh] = await Promise.all([
    getNewsEvents('vi'),
    getNewsEvents('en'),
    getNewsEvents('zh'),
  ]);
  const allSlugs = [...vi, ...en, ...zh].map((n) => n.slug);
  const unique = Array.from(new Set(allSlugs));
  return unique;
}

/**
 * Lấy danh sách sự kiện nổi bật từ WordPress hoặc dữ liệu chuẩn bị sẵn
 */
export async function getFeaturedEvents(
  lang: string = 'vi',
  limit: number = 3,
): Promise<NewsEvent[]> {
  try {
    const allNews = await getNewsEvents(lang);
    const fallbackList = getFallbackNews(lang).filter(
      (item) =>
        item.isEvent ||
        (item.category || '').toLowerCase().includes('kiện') ||
        (item.category || '').toLowerCase().includes('event') ||
        (item.category || '').toLowerCase().includes('活动') ||
        Boolean(item.eventDate),
    );

    if (!allNews || allNews.length === 0) {
      return fallbackList.slice(0, limit);
    }

    // Lọc sự kiện từ danh sách bài viết
    const events = allNews.filter((item) => {
      if (item.isEvent) return true;
      const catLower = (item.category || '').toLowerCase();
      const slugs = item.categorySlugs || [];
      const names = item.categories || [];
      const tags = (item.tags || []).map((t) => t.toLowerCase());
      return (
        slugs.some(
          (s) =>
            s.includes('su-kien') ||
            s.includes('event') ||
            s.includes('trien-lam'),
        ) ||
        names.some(
          (n) =>
            n.toLowerCase().includes('sự kiện') ||
            n.toLowerCase().includes('event'),
        ) ||
        catLower.includes('kiện') ||
        catLower.includes('event') ||
        catLower.includes('活动') ||
        catLower.includes('triển lãm') ||
        Boolean(item.eventDate) ||
        tags.some(
          (t) =>
            t.includes('sự kiện') ||
            t.includes('event') ||
            t.includes('triển lãm') ||
            t.includes('hội chợ') ||
            t.includes('foodexpo') ||
            t.includes('thaifex') ||
            t.includes('gulfood') ||
            t.includes('展会'),
        )
      );
    });

    if (events.length > 0) {
      // Ưu tiên bài gắn mác nổi bật nếu có
      const featured = events.filter((item) => {
        if (item.isFeatured) return true;
        const catLower = (item.category || '').toLowerCase();
        const slugs = item.categorySlugs || [];
        const names = item.categories || [];
        const tags = (item.tags || []).map((t) => t.toLowerCase());
        return (
          slugs.some((s) => s.includes('noi-bat') || s.includes('featured')) ||
          names.some(
            (n) =>
              n.toLowerCase().includes('nổi bật') ||
              n.toLowerCase().includes('featured'),
          ) ||
          catLower.includes('nổi bật') ||
          catLower.includes('featured') ||
          tags.some((t) => t.includes('nổi bật') || t.includes('featured'))
        );
      });

      const chosen = featured.length > 0 ? featured : events;
      const withImages = chosen.filter((e) => Boolean(e.image));
      const prioritized = withImages.length > 0 ? withImages : chosen;
      return prioritized.slice(0, limit);
    }

    return fallbackList.filter((f) => Boolean(f.image)).slice(0, limit);
  } catch {
    const fallbackList = getFallbackNews(lang).filter(
      (item) =>
        Boolean(item.image) &&
        (item.isEvent ||
          (item.category || '').toLowerCase().includes('kiện') ||
          (item.category || '').toLowerCase().includes('event') ||
          (item.category || '').toLowerCase().includes('活动') ||
          Boolean(item.eventDate)),
    );
    return fallbackList.slice(0, limit);
  }
}

/**
 * Lấy danh sách tin tức nổi bật từ WordPress (category/tag: noi-bat / featured)
 * Tách biệt với sự kiện để tránh trùng lặp hiển thị trên trang chủ
 */
export async function getFeaturedNews(
  lang: string = 'vi',
  limit: number = 3,
): Promise<NewsEvent[]> {
  try {
    const allNews = await getNewsEvents(lang);
    const fallbackNewsOnly = getFallbackNews(lang).filter(
      (item) =>
        !item.isEvent &&
        !(item.category || '').toLowerCase().includes('kiện') &&
        !(item.category || '').toLowerCase().includes('event') &&
        !(item.category || '').toLowerCase().includes('活动'),
    );

    if (!allNews || allNews.length === 0) {
      return (
        fallbackNewsOnly.length > 0 ? fallbackNewsOnly : getFallbackNews(lang)
      ).slice(0, limit);
    }

    // Tách riêng tin tức không phải sự kiện (loại trừ tất cả sự kiện)
    const newsOnly = allNews.filter((item) => {
      if (item.isEvent) return false;
      const slugs = item.categorySlugs || [];
      const names = item.categories || [];
      const catLower = (item.category || '').toLowerCase();
      const isAnEvent =
        slugs.some(
          (s) =>
            s.includes('su-kien') ||
            s.includes('event') ||
            s.includes('trien-lam'),
        ) ||
        names.some(
          (n) =>
            n.toLowerCase().includes('sự kiện') ||
            n.toLowerCase().includes('event'),
        ) ||
        catLower.includes('kiện') ||
        catLower.includes('event') ||
        catLower.includes('活动') ||
        Boolean(item.eventDate);

      return !isAnEvent;
    });

    const targetPool = newsOnly.length > 0 ? newsOnly : allNews;

    // Lọc bài viết có category hoặc tag chứa từ khóa nổi bật / featured
    const featured = targetPool.filter((item) => {
      if (item.isFeatured) return true;
      const catLower = (item.category || '').toLowerCase();
      const slugs = item.categorySlugs || [];
      const names = item.categories || [];
      const tags = (item.tags || []).map((t) => t.toLowerCase());
      return (
        slugs.some((s) => s.includes('noi-bat') || s.includes('featured')) ||
        names.some(
          (n) =>
            n.toLowerCase().includes('nổi bật') ||
            n.toLowerCase().includes('featured'),
        ) ||
        catLower.includes('nổi bật') ||
        catLower.includes('featured') ||
        tags.some((t) => t.includes('nổi bật') || t.includes('featured'))
      );
    });

    const chosen = featured.length > 0 ? featured : targetPool;
    if (chosen.length >= limit) {
      return chosen.slice(0, limit);
    }
    const chosenSlugs = new Set(chosen.map((e) => e.slug));
    const needed = fallbackNewsOnly.filter((f) => !chosenSlugs.has(f.slug));
    return [...chosen, ...needed].slice(0, limit);
  } catch {
    const fallbackNewsOnly = getFallbackNews(lang).filter(
      (item) =>
        !item.isEvent &&
        !(item.category || '').toLowerCase().includes('kiện') &&
        !(item.category || '').toLowerCase().includes('event') &&
        !(item.category || '').toLowerCase().includes('活动'),
    );
    return (
      fallbackNewsOnly.length > 0 ? fallbackNewsOnly : getFallbackNews(lang)
    ).slice(0, limit);
  }
}
