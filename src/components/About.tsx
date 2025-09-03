import { Badge } from "@/components/ui/badge";

const About = () => {
  const trustedCompanies = [
    "IBM", "AMD", "Microsoft", "Qualcomm", "Lockheed Martin"];

  return (
    <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div>
              <br />
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                <span className="bg-gradient-text bg-clip-text text-transparent">
                 About TeamUP Tech
                </span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
               Teamup Tech provides expert physical design engineering services for the telecommunications and networking industry, enabling innovation at the intersection of silicon and connectivity. Our engineers have contributed to critical projects at Microsoft, Qualcomm, IBM, GlobalFoundries, Lockheed Martin, and AMD, delivering robust design implementations for CPUs, GPUs, 5G modems, and networking SoCs.
              </p>
             <p className="text-lg text-muted-foreground leading-relaxed mt-2">
              With decades of combined expertise across 5nm, 7nm, and 14nm technology nodes, we help clients reduce power, improve performance, and accelerate time-to-market for mission-critical designs in wireless, broadband, and networking infrastructure.
             </p>
            </div>
          </div>

          {/* Trusted by Industry Leaders */}
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Trusted by Industry Leaders
            </h3>
            <div className="space-y-4">
              {trustedCompanies.map((company, index) => (
                <div 
                  key={company}
                  className="bg-card/50 backdrop-blur-sm border border-border rounded-lg p-4 flex items-center justify-between hover:bg-card/70 transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${0.3 + index * 0.05}s` }}
                >
                  <span className="text-foreground font-medium">
                    {company}
                  </span>
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <div 
                        key={i} 
                        className="w-2 h-2 bg-primary rounded-full"
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;