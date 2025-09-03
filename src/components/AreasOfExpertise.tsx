import { Badge } from "@/components/ui/badge";

const AreasOfExpertise = () => {
const expertiseAreas = [
  {
    title: "Advanced Node Design",
    description: "Implementation at 5nm, 7nm, 14nm nodes."
  },
  {
    title: "RTL-to-GDSII Flows",
    description: "End-to-end synthesis, PnR, STA, and sign-off."
  },
  {
    title: "Telecom & Networking SoCs",
    description: "CPUs, modems, SerDes, memory subsystems."
  },
  {
    title: "Power & Timing Optimization",
    description: "Multi-corner, multi-mode STA and ECO flows."
  },
  {
    title: "Verification & Physical Sign-Off",
    description: "LVS, DRC, EMIR, and yield analysis."
  },
  {
    title: "Custom Flows & Automation",
    description: "TCL-based automation for efficiency and reliability."
  }
];




  return (
    <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
         
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-text bg-clip-text text-transparent">
              Area of Expertise
            </span>
          </h2>
          
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {expertiseAreas.map((area, index) => (
            <div 
              key={index}
              className="p-6 bg-gradient-card border border-card-border rounded-xl backdrop-blur-sm hover:shadow-card transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-xl font-bold text-foreground mb-3">
                {area.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AreasOfExpertise;