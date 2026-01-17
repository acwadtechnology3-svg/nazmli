import { X, Search } from "lucide-react";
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

const Industries = () => {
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
            <div key={industry.title} className="text-right group cursor-pointer">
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
