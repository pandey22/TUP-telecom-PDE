import { Badge } from "@/components/ui/badge";

const TechStack = () => {
const techCategories = [
  {
    title: "EDA Tools",
    items: ["Cadence Innovus", "Synopsys Fusion Compiler", "Design Compiler", "PrimeTime", "Tempus"]
  },
  {
    title: "Verification",
    items: ["Calibre", "Pegasus", "StarRC", "Signal Integrity", "EMIR"]
  },
  {
    title: "Scripting & Automation",
    items: ["Tcl", "Perl", "Python", "Shell scripting"]
  },
  {
    title: "Process Nodes",
    items: ["TSMC", "Samsung", "Intel", "GlobalFoundries (5nm–22nm)"]
  },
  {
    title: "Design Domains",
    items: ["CPUs", "GPUs", "5G Modems", "Networking IPs", "SerDes"]
  },
  {
    title: "Low-Power Design",
    items: ["Power gating", "Clock gating", "Optimization for 5nm–14nm nodes"]
  }
];




  return (
    <section className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-text bg-clip-text text-transparent">
              Technology Stack and
            </span>
            <span className="text-foreground"> Tools</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {techCategories.map((category, index) => (
            <div 
              key={index}
              className="p-6 bg-gradient-card border border-card-border rounded-xl backdrop-blur-sm hover:shadow-card transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-xl font-bold text-foreground mb-4">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((item, itemIndex) => (
                  <span 
                    key={itemIndex}
                    className="px-3 py-1 bg-secondary/50 text-secondary-foreground rounded-full text-sm border border-border/50"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;