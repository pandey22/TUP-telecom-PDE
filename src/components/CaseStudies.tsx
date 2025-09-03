import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ChevronRight, X } from "lucide-react";

const CaseStudies = () => {
const caseStudies = [
  {
    id: 1,
    title: "Quantum & Xbox Projects",
    shortDesc: "Contributed to Microsoft’s quantum computing and Xbox SoCs, delivering physical implementation in advanced nodes (5nm/7nm/45nm).",
    category: "Microsoft",
    client: "Microsoft",
    problem: "Microsoft required timing-closed, power-optimized designs for gaming and quantum SoCs.",
    approach: "Implemented RTL-to-GDSII flows, performed STA, and developed custom automation scripts for performance-critical datapaths.",
    tools: "Cadence Innovus, Synopsys Fusion Compiler, PrimeTime, TCL automation.",
    outcome: "Enabled Microsoft to bring high-performance SoCs to market faster, supporting next-gen gaming and research systems.",
    impact: "Delivered reliable and power-efficient designs for Microsoft’s advanced SoCs."
  },
  {
    id: 2,
    title: "5G Modem IP Design",
    shortDesc: "Delivered 7nm and 14nm hard-macro memory and datapath IP blocks for Qualcomm’s 5G modem.",
    category: "Qualcomm",
    client: "Qualcomm",
    problem: "Qualcomm needed optimized IP blocks for its high-throughput 5G modem subsystems.",
    approach: "Developed custom floorplans, routing, and timing optimization scripts to deliver reliable IP macros.",
    tools: "Cadence Innovus, Calibre, PrimeTime, SI checks.",
    outcome: "Strengthened Qualcomm’s 5G leadership by delivering efficient, scalable IPs for global deployment.",
    impact: "Enabled Qualcomm to accelerate delivery of next-gen 5G modem technology."
  },
  {
    id: 3,
    title: "Z-Series Server Chips",
    shortDesc: "Supported IBM’s Z-series server processors with block-level and chip-level physical design at 7nm/14nm.",
    category: "IBM",
    client: "IBM",
    problem: "IBM’s enterprise server designs required robust STA and physical verification across large, complex chips.",
    approach: "Performed synthesis, floorplanning, STA, and sign-off verification; optimized critical paths and ECOs.",
    tools: "Cadence Innovus, Tempus, Calibre, Synopsys tools.",
    outcome: "Helped IBM deliver reliable, enterprise-grade processors with improved timing closure and manufacturability.",
    impact: "Delivered robust designs powering IBM’s high-performance enterprise systems."
  },
  {
    id: 4,
    title: "Power9 SoC Integration",
    shortDesc: "Contributed to IBM Power9 tapeouts while consulting at GlobalFoundries, supporting IO SerDes IP in 14nm.",
    category: "GlobalFoundries",
    client: "GlobalFoundries (for IBM)",
    problem: "The Power9 project required optimized SerDes IP integration with strict timing and yield constraints.",
    approach: "Delivered optimized floorplans, performed clock tree design, routing, and sign-off verification.",
    tools: "Innovus, PrimeTime, Calibre, EMIR analysis.",
    outcome: "Enabled successful Power9 tapeouts, improving IBM’s high-performance computing platforms.",
    impact: "Ensured reliable SerDes integration and manufacturable high-performance SoCs."
  }
];



  return (
    <section id="case-studies" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <Badge variant="outline" className="mb-4">
            Case Studies
          </Badge>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-text bg-clip-text text-transparent">
              Real Results
            </span>
            <span className="text-foreground"> from Real Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hear from those who've experienced the difference. Our customers share success stories, 
            showcasing the impact of our solutions. From small businesses to leaders, see how we've helped 
            people achieve results. Let their experiences inspire you!
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {caseStudies.map((study, index) => (
            <Card 
              key={study.id} 
              className="bg-gradient-card border-card-border backdrop-blur-sm hover:shadow-card transition-all duration-300 animate-fade-in flex flex-col w-full"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="pb-3">
                <Badge variant="secondary" className="w-fit mb-2 text-xs">
                  {study.category}
                </Badge>
                <CardTitle className="text-lg font-bold text-foreground line-clamp-3 mb-2">
                  {study.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground text-sm line-clamp-5 flex-1">
                  {study.shortDesc}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 pb-4 mt-auto">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline-hero" size="sm" className="group w-50 text-sm h-10 mt-8">
                      Read Full Case Study
                      <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto bg-background border border-border">
                    <DialogHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <Badge variant="secondary" className="mb-2">
                            {study.category}
                          </Badge>
                          <DialogTitle className="text-2xl font-bold text-foreground pr-8">
                            {study.title}
                          </DialogTitle>
                        </div>
                      </div>
                    </DialogHeader>
                    
                    <div className="space-y-6 mt-6">
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-2">Client/Context</h4>
                        <p className="text-muted-foreground">{study.client}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-2">Problem</h4>
                        <p className="text-muted-foreground">{study.problem}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-2">Approach</h4>
                        <p className="text-muted-foreground">{study.approach}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-2">Tools/Tech</h4>
                        <p className="text-muted-foreground">{study.tools}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-2">Outcome</h4>
                        <p className="text-muted-foreground">{study.outcome}</p>
                      </div>
                      
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-2">Impact</h4>
                        <p className="text-muted-foreground">{study.impact}</p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;