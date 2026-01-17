import { Store, Building2, ShoppingBag, Truck, Briefcase, Utensils } from "lucide-react";

const IndustriesSection = () => {
  const industries = [
    { icon: Store, label: "المتاجر والتجزئة" },
    { icon: Building2, label: "الشركات والمؤسسات" },
    { icon: ShoppingBag, label: "التجارة الإلكترونية" },
    { icon: Truck, label: "الخدمات اللوجستية" },
    { icon: Briefcase, label: "الخدمات المهنية" },
    { icon: Utensils, label: "المطاعم والضيافة" },
  ];

  return (
    <section id="industries" className="py-20 md:py-32 hero-gradient">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            مناسب لجميع مجالات العمل
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            أكثر من 50 نشاط تجاري يثق بدفترة لإدارة أعماله
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="group flex flex-col items-center p-6 bg-card rounded-xl border border-border hover:border-accent/50 hover:shadow-md transition-all duration-300 cursor-pointer"
            >
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                <industry.icon className="w-8 h-8 text-accent" />
              </div>
              <span className="text-sm font-medium text-foreground text-center">{industry.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
