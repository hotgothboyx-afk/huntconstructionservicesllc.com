import { Card } from "./ui/card";
import { Building2, FileCheck, Shield, ClipboardList, Users, Wrench } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Construction Management",
    description: "Comprehensive oversight of residential and commercial construction projects from start to finish.",
  },
  {
    icon: Shield,
    title: "Disaster Recovery",
    description: "FEMA project specialist services for disaster recovery and infrastructure rebuilding projects.",
  },
  {
    icon: FileCheck,
    title: "Inspections & Permitting",
    description: "Professional site inspections and coordination with federal, state, and local agencies.",
  },
  {
    icon: ClipboardList,
    title: "Cost Estimating",
    description: "Detailed construction cost estimates using RS Means and CEF formats for accurate budgeting.",
  },
  {
    icon: Users,
    title: "Project Formulation",
    description: "Expert development of damage descriptions, scopes of work, and project specifications.",
  },
  {
    icon: Wrench,
    title: "Infrastructure Services",
    description: "Specialized services for water/sewer systems, roads, and municipal facility projects.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-green-800 mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Providing comprehensive construction consulting and management services
            for both residential and commercial projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-xl transition-shadow bg-white border-gray-200">
                <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-7 h-7 text-green-700" />
                </div>
                <h3 className="text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
