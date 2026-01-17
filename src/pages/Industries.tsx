import { useState } from "react";
import {
  X,
  Search,
  ChevronRight,
  LayoutGrid,
  Shirt,
  Car,
  PaintBucket,
  SprayCan,
  BookOpen,
  Smartphone,
  Store,
  Glasses,
  Gem,
  Coffee,
  Monitor,
  Armchair,
  Truck,
  Trees,
  Factory,
  Building2,
  Brush,
  Wrench,
  Gamepad2,
  Fan,
  Waves,
  Users,
  Globe,
  Briefcase,
  Languages,
  Server,
  Printer,
  Scale,
  Megaphone,
  Calculator,
  Stethoscope,
  TestTube,
  Baby,
  Pill,
  Syringe,
  Activity,
  Ship,
  Package,
  Plane,
  Hotel,
  Tent,
  Scissors,
  Dumbbell,
  School,
  GraduationCap,
  CarFront,
  Disc,
  Bus,
  Ticket,
  HardHat,
  Hammer
} from "lucide-react";
import { Link } from "react-router-dom";

const industries = [
  {
    title: "المحلات التجارية",
    description: "إدارة المحال التجارية ونقاط البيع (الكاشير) ومتابعة المخزون والنقدية."
  },
  {
    title: "الحِرَف والخدمات المهنية",
    description: "أدوات سهلة لتسجيل طلبات العملاء ومتابعة أوامر الشغل حتى التسليم."
  },
  {
    title: "المكاتب وخدمات الأعمال",
    description: "إدارة الخدمات والمشاريع ومتابعة العملاء مع تذكير تلقائي للمواعيد والإستشارات."
  },
  {
    title: "الرعاية الطبية",
    description: "إدارة خدمات الرعاية الصحية، والحجوزات والمواعيد وتنظيم الطاقم الطبي."
  },
  {
    title: "الخدمات اللوجستية",
    description: "إدارة حسابات شركات اللوجستيات ووكالات الشحن وسلاسل التوريد."
  },
  {
    title: "السياحة والضيافة",
    description: "إدارة الوحدات ومتابعة الحجوزات والعملاء وتكاليف التشغيل وتنظيم العاملين."
  },
  {
    title: "التجميل واللياقة البدنية",
    description: "إدارة العضويات وحضور العملاء، متابعة الإشتراكات والباقات والمدفوعات أونلاين."
  },
  {
    title: "التعليم",
    description: "إدارة الحسابات ومتابعة قوائم الطلاب والدورات التعليمية وطاقم التدريس."
  },
  {
    title: "السيارات",
    description: "شراء وبيع وصيانة السيارات وإدارة مخزون قطع الغيار والتوريدات وإدارة الوكلاء."
  },
  {
    title: "النقل",
    description: "أدوات ذكية لجدولة الحجوزات وتتبع النقل وإيجار السيارات و الليموزين والمواصلات."
  },
  {
    title: "المقاولات والعقارات",
    description: "حلول بيع وشراء وتأجير العقارات وإدارة المشاريع والمقاولات والمستخلصات."
  }
];

const retailSubCategories = [
  { icon: Shirt, title: "برنامج إدارة محلات الملابس" },
  { icon: Car, title: "برنامج إدارة متاجر قطع غيار السيارات" },
  { icon: PaintBucket, title: "شركات الدهانات" },
  { icon: SprayCan, title: "برنامج إدارة محلات العطور" },
  { icon: BookOpen, title: "برنامج إدارة المكتبات" },
  { icon: Smartphone, title: "برنامج إدارة محلات الجوالات" },
  { icon: LayoutGrid, title: "برنامج إدارة مخازن السيراميك" },
  { icon: Store, title: "برنامج إدارة المحلات التجارية" },
  { icon: Glasses, title: "برنامج إدارة محلات النظارات والبصريات" },
  { icon: Gem, title: "برنامج إدارة محلات الذهب والمجوهرات" },
  { icon: Coffee, title: "برنامج إدارة الكافيهات" },
  { icon: Monitor, title: "برنامج إدارة محلات الكمبيوتر" },
];

const tradesSubCategories = [
  { icon: Armchair, title: "برنامج إدارة ورش الموبيليا" },
  { icon: Truck, title: "برنامج إدارة شركات تأجير المعدات" },
  { icon: Trees, title: "برنامج إدارة مشاريع اللاند سكيب" },
  { icon: Waves, title: "برنامج إدارة مراكز تنظيف وكي الملابس (المغسلة)" },
  { icon: Factory, title: "برنامج إدارة المصانع" },
  { icon: Building2, title: "برنامج إدارة مساحات العمل المشتركة" },
  { icon: Brush, title: "برنامج إدارة شركات النظافة" },
  { icon: Wrench, title: "برنامج إدارة مراكز الصيانة و الدعم الفني | دفترة" },
  { icon: Gamepad2, title: "برنامج ادارة صالات الألعاب والبلايستيشن" },
  { icon: Fan, title: "برنامج إدارة مراكز تركيب وصيانة أجهزة التكييف" },
];

const officeSubCategories = [
  { icon: Users, title: "برنامج إدارة شركات ومكاتب الاستقدام" },
  { icon: Globe, title: "برنامج إدارة المبيعات للمتاجر الإلكترونية" },
  { icon: Briefcase, title: "برنامج دفترة لإدارة المكاتب و الشركات الاستشارية" },
  { icon: Languages, title: "برنامج إدارة مراكز الترجمة" },
  { icon: Server, title: "برنامج إدارة شركات الاستضافة وتطوير المواقع" },
  { icon: Printer, title: "برنامج إدارة شركات الطباعة والدعاية والإعلان" },
  { icon: Scale, title: "برنامج إدارة مكاتب المحاماة والاستشارات القانونية" },
  { icon: Megaphone, title: "برنامج إدارة شركات التسويق" },
  { icon: Calculator, title: "برنامج دفترة لإدارة مكاتب المحاسبة" },
];

const medicalSubCategories = [
  { icon: Stethoscope, title: "برنامج إدارة العيادات والمراكز الطبية" },
  { icon: TestTube, title: "برنامج إدارة معامل التحاليل الطبية" },
  { icon: Activity, title: "برنامج إدارة عيادات الأسنان" }, // Dental often uses tooth icon, Activity is placeholder if not available. Lucide has no tooth? maybe Smile? sticking to Activity or Stethoscope.
  { icon: Baby, title: "برنامج إدارة عيادات الأطفال" },
  { icon: Pill, title: "برنامج إدارة شركات الأدوية" },
  { icon: Stethoscope, title: "برنامج إدارة عيادات النساء والتوليد" }, // Reusing Stethoscope or maybe Baby?
  { icon: Syringe, title: "برنامج إدارة الصيدليات" },
];

const logisticsSubCategories = [
  { icon: Ship, title: "برنامج إدارة شركات الشحن واللوجستيات" },
];

const tourismSubCategories = [
  { icon: Hotel, title: "برنامج إدارة الفنادق" },
  { icon: Plane, title: "برنامج إدارة شركات السفر والسياحة" },
];

const beautySubCategories = [
  { icon: Scissors, title: "برنامج إدارة مراكز التجميل و صالونات الكوافير والمشاغل النسائية" },
  { icon: Dumbbell, title: "برنامج إدارة الجيم و مراكز اللياقة و النوادي الصحية" },
];

const educationSubCategories = [
  { icon: GraduationCap, title: "برنامج إدارة المراكز التعليمية" },
  { icon: School, title: "برنامج إدارة المدارس والحضانات" },
];

const automotiveSubCategories = [
  { icon: CarFront, title: "برنامج إدارة معارض السيارات" },
  { icon: Wrench, title: "برنامج إدارة مراكز صيانة السيارات | دفترة" },
  { icon: Disc, title: "برنامج إدارة متاجر قطع غيار السيارات" },
];

const transportSubCategories = [
  { icon: Car, title: "برنامج إدارة شركات تأجير السيارات والليموزين" },
  { icon: Bus, title: "برنامج إدارة رحلات النقل والمواصلات" },
];

const realEstateSubCategories = [
  { icon: Building2, title: "برنامج إدارة شركات الإنشاء والاستثمار العقاري" },
  { icon: HardHat, title: "برنامج إدارة شركات المقاولات" },
];

const subCategoriesMap: Record<string, typeof retailSubCategories> = {
  "المحلات التجارية": retailSubCategories,
  "الحِرَف والخدمات المهنية": tradesSubCategories,
  "المكاتب وخدمات الأعمال": officeSubCategories,
  "الرعاية الطبية": medicalSubCategories,
  "الخدمات اللوجستية": logisticsSubCategories,
  "السياحة والضيافة": tourismSubCategories,
  "التجميل واللياقة البدنية": beautySubCategories,
  "التعليم": educationSubCategories,
  "السيارات": automotiveSubCategories,
  "النقل": transportSubCategories,
  "المقاولات والعقارات": realEstateSubCategories,
};

const Industries = () => {
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);

  const handleIndustryClick = (title: string) => {
    if (subCategoriesMap[title]) {
      setSelectedIndustry(title);
    }
  };

  const handleBack = () => {
    setSelectedIndustry(null);
  };

  const currentSubCategories = selectedIndustry ? subCategoriesMap[selectedIndustry] : null;

  if (selectedIndustry && currentSubCategories) {
    return (
      <div dir="rtl" className="min-h-screen bg-background">
        {/* Header */}
        <div className="border-b border-border py-6">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between">
              {/* Back Actions */}
              <div className="flex items-center gap-6">
                <button
                  onClick={handleBack}
                  className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  <ChevronRight className="w-5 h-5" />
                  الرجوع
                </button>
                <button
                  onClick={handleBack}
                  className="flex items-center gap-2 text-foreground font-bold hover:text-foreground/80 transition-colors"
                >
                  <LayoutGrid className="w-5 h-5" />
                  عرض جميع المجالات
                </button>
              </div>

              {/* Title */}
              <h1 className="text-2xl font-bold text-foreground">
                {selectedIndustry}
              </h1>
            </div>
            {/* Close - Hidden in sub-view based on image, but maybe keep for consistency? Image has an X in top left actually */}
            {/* The image shows 'X' on the top left (Far left in RTL means top right in LTR? No, RTL: Right is start. Image shows X on the far LEFT corner). 
                Wait, if it's RTL:
                [X] .................... [Title]
                Actually looking at the image:
                Top Left: X (Close)
                Below that header strip:
                Left: < Back | View All
                Right: Title
                
                Let's stick to the container layout.
                */}
          </div>
        </div>
        {/* Sub-categories Grid */}
        <div className="container mx-auto px-4 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentSubCategories.map((sub, index) => (
              <div key={index} className="flex items-center gap-3 p-4 hover:bg-muted/50 rounded-lg cursor-pointer transition-colors group">
                <span className="text-base font-medium text-foreground group-hover:text-primary transition-colors">
                  {sub.title}
                </span>
                <div className="text-primary">
                  <sub.icon className="w-6 h-6" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Close Button */}
            <Link to="/" className="p-2 hover:bg-muted rounded-full transition-colors">
              <X className="w-6 h-6 text-muted-foreground" />
            </Link>

            {/* Description Text */}
            <p className="text-muted-foreground text-sm md:text-base max-w-lg text-center hidden md:block">
              اكتشف قطاعك أو مجالك؛ بناءً على المجال المختار، سنقوم بتخصيص تجربة النظام لتناسب احتياجات عملك.
            </p>

            {/* Search Input */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="ابحث عن مجال عملك"
                  className="w-48 md:w-64 py-2 px-4 pr-10 border-b-2 border-primary bg-transparent text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Industries Grid */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {industries.map((industry) => (
            <div
              key={industry.title}
              className="text-right group cursor-pointer"
              onClick={() => handleIndustryClick(industry.title)}
            >
              <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                {industry.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {industry.description}
              </p>
            </div>
          ))}

          {/* View All Link */}
          <div className="text-right group cursor-pointer">
            <h3 className="text-xl font-bold text-accent hover:text-accent/80 transition-colors">
              عرض جميع المجالات
            </h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Industries;

