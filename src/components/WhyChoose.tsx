import { Badge } from "@/components/ui/badge";
import { Shield, Zap, Target, Settings, Lock, TrendingUp } from "lucide-react";

const WhyChoose = () => {
const reasons = [
  {
    title: "Proven Track Record",
    description: "Proven track record with Microsoft, Qualcomm, IBM, and GlobalFoundries."
  },
  {
    title: "Telecom & Networking SoC Expertise",
    description: "Specialists in telecom and networking SoCs across advanced nodes."
  },
  {
    title: "Block-to-Chip Integration",
    description: "Expertise from block-level IPs to full-chip integration."
  },
  {
    title: "Flexible Engagement Model",
    description: "Flexible model: contract engineers or full project ownership."
  },
  {
    title: "Focus on PPA & Manufacturability",
    description: "Strong focus on timing closure, power optimization, and manufacturability."
  },
  {
    title: "End-to-End Ownership",
    description: "From RTL to tapeout, our engineers manage the full design cycle with accountability and precision."
  }
];



  return (
    <section className="py-20 bg-gradient-hero">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-text bg-clip-text text-transparent">
              Why Choose
            </span>
            <span className="text-foreground"> TeamUP Tech</span>
          </h2>
          
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reasons.map((reason, index) => (
            <div 
              key={index}
              className="p-6 bg-gradient-card border border-card-border rounded-xl backdrop-blur-sm hover:shadow-card transition-all duration-300 animate-fade-in flex flex-col items-start"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              
              <h3 className="text-xl font-bold text-foreground mb-3">
                {reason.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;