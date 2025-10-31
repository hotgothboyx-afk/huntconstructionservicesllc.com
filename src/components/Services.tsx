import { Card } from "./ui/card";
import { Building2, FileCheck, Shield, ClipboardList, Users, Wrench } from "lucide-react";

const services = [
  {
    icon: Building2,
    title: "Construction Management",
    description: "Providing comprehensive construction consulting and management services for both residential and commercial projects. We identify the services needed for your project including budgets, permits, engineers, plans, and construction operations. We provide inspection services throughout your project ensuring that work is performed to contract specifications and work schedules. We help you save you money and time.",
  },
  {
    icon: Shield,
    title: "Disaster Recovery",
    description: "Emergency Management Services for Natural Disaster Recovery projects including coordination for oil spill and hazardous waste removal operations.",
  },
  {
    icon: FileCheck,
    title: "Inspections & Permitting",
    description: "Professional site inspections for water and wastewater construction projects, Land development projects. Construction Projects Permits coordination with federal, state, and local permitting agencies.",
  },
  {
    icon: ClipboardList,
    title: "Cost Estimating",
    description: "Detailed construction cost estimates using RS Means and CEF formats for accurate budgeting.",
  },
  {
    icon: Users,
    title: "Project Formulation",
    description: "Expert development of New Construction Plans, Existing Damage Descriptions, Projects Scope of Work, and Project Specifications.",
  },
  {
    icon: Wrench,
    title: "Infrastructure Services",
    description: "Specialized Inspection and coordination services for water and sewer systems, driveway and roadway construction.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-green-800 mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Expert construction consulting services for residential and commercial projects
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
