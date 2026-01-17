import { FileText, Users, Package, Calculator, TrendingUp, Shield } from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: FileText,
      title: "الفواتير الإلكترونية",
      description: "أصدر فواتير إلكترونية معتمدة متوافقة مع هيئة الزكاة والضريبة",
    },
    {
      icon: Users,
      title: "إدارة العملاء",
      description: "تتبع عملاءك وسجل معاملاتهم وأدر علاقاتك معهم بسهولة",
    },
    {
      icon: Package,
      title: "إدارة المخزون",
      description: "راقب مخزونك وتتبع حركة المنتجات والمواد الخام",
    },
    {
      icon: Calculator,
      title: "المحاسبة والحسابات",
      description: "أدر حساباتك المالية وتابع التقارير المحاسبية بدقة",
    },
    {
      icon: TrendingUp,
      title: "التقارير والتحليلات",
      description: "احصل على رؤى واضحة لأداء أعمالك من خلال تقارير شاملة",
    },
    {
      icon: Shield,
      title: "أمان وحماية",
      description: "بياناتك محمية بأعلى معايير الأمان والتشفير",
    },
  ];

  return (
    <section id="programs" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            كل ما تحتاجه لإدارة أعمالك
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            حلول متكاملة تغطي جميع جوانب عملك من الفوترة إلى المخزون والمحاسبة
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 bg-background rounded-xl border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent/20 transition-colors">
                <feature.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3 text-right">{feature.title}</h3>
              <p className="text-muted-foreground text-right leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
