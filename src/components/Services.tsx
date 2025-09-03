import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Wrench, ChevronRight } from "lucide-react";

const Services = () => {
const services = [
  {
    icon: Users,
    title: "On-Demand Physical Design Engineers",
    description:
      "Access contract engineers experienced in the complete physical design cycle.",
    features: [
      "RTL-to-GDSII implementation across advanced nodes (5nm–14nm)",
      "Floorplanning, placement, routing, and power grid optimization",
      "Static timing analysis (STA), ECOs, and timing closure",
      "Experience in low-power, multi-domain, and hierarchical designs",
      "Proven track record with Qualcomm, IBM, and Microsoft"
    ]
  },
  {
    icon: Wrench,
    title: "End-to-End Physical Design Services",
    description:
      "Comprehensive support from synthesis to tapeout.",
    features: [
      "Block-level and chip-level PnR with Cadence Innovus & Synopsys Fusion",
      "Clock tree synthesis (CTS) and timing/power integrity checks",
      "Physical verification (LVS, DRC, EMIR, Yield) with Calibre & Pegasus",
      "Design for manufacturability and sign-off deliverables",
      "Expertise in networking SoCs, modems, and high-speed datapaths"
    ]
  }
];




  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="outline" className="mb-4">
            Featured Services
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-text bg-clip-text text-transparent">
              Reliable Service
            </span>
            <span className="text-foreground"> for Your Company</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We are dedicated to keeping your business connected with efficient networking solutions. 
            We ensure your company has the reliability and scalability needed to thrive in today's digital landscape.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="bg-gradient-card border-card-border backdrop-blur-sm hover:shadow-card transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <CardHeader className="pb-4">
                <div className="w-16 h-16 bg-gradient-accent rounded-2xl flex items-center justify-center mb-4 shadow-glow">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-2xl font-bold text-foreground">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground text-lg">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start text-muted-foreground">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;