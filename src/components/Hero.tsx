import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative h-[600px] flex items-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1759931373726-298a1df1960c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tZXJjaWFsJTIwY29uc3RydWN0aW9uJTIwYnVpbGRpbmclMjBwcm9qZWN0fGVufDF8fHx8MTc2MjA5MTAzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Commercial construction project"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/60 to-gray-900/40"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl text-white">
          <h2 className="text-white mb-6">
            Expert Construction Consulting & Management Services
          </h2>
          <p className="text-xl mb-8 text-gray-200">
            Over 25 years of experience in Land development, Commercial and Residential construction projects, construction management, site damage inspections, coordinating and formulating reimbursement grants for disaster recovery projects with federal, state and local agencies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              onClick={() => scrollToSection("contact")}
              className="bg-green-600 hover:bg-green-700 px-8 py-6 font-semibold"
              style={{ color: 'white' }}
            >
              Get Started
            </Button>
            <Button 
              onClick={() => scrollToSection("services")}
              variant="outline" 
              className="border-2 border-white bg-white hover:bg-green-700 px-8 py-6 font-semibold"
              style={{ color: '#166534' }}
            >
              Our Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}