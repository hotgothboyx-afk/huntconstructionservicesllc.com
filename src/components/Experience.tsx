import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Briefcase } from "lucide-react";

interface Position {
  company: string;
  role: string;
  period: string;
  responsibilities: string[];
}

const positions: Position[] = [
  {
    company: "FEMA – Public Assistance Program",
    role: "Reservist, Site Inspector & Project Specialist",
    period: "2017–Present",
    responsibilities: [
      "Developed Damage Descriptions, Scopes of Work, and Cost Estimates for recovery projects",
      "Worked extensively with FEMA disasters DR4393, DR4339, DR4331, DR4085, and others",
      "Managed teams of reservists and specialists across multiple FEMA branches (PR, MS, WV, NC)",
      "Formulated large-scale construction estimates using RS Means and CEF formats",
      "Conducted site inspections for infrastructure, public facilities, and municipal properties",
      "Trained FEMA staff and contractors in estimating principles and project formulation",
    ],
  },
  {
    company: "Louis Berger Water Services",
    role: "Construction Inspector II – Washington Suburban Sanitary Commission (WSSC)",
    period: "2015–2017",
    responsibilities: [
      "Inspected construction and restoration of water/sewer systems, roads, and public water connections",
      "Ensured compliance with contract plans, materials, and safety standards",
      "Prepared inspection reports, project progress documentation, and contractor payment approvals",
      "Led meetings with agencies and contractors to resolve field construction issues",
    ],
  },
  {
    company: "Landmark Consulting LLC",
    role: "Construction Project Estimator & Damage Assessment Consultant",
    period: "2013–2014",
    responsibilities: [
      "Performed facility damage assessments and construction cost estimates in NJ and LA",
      "Projects included Borough administrative offices, water treatment plants, and university facilities",
    ],
  },
  {
    company: "Tidal Basin Government Consulting",
    role: "Disaster Recovery Construction & Grants Management Consultant",
    period: "2013–2014",
    responsibilities: [
      "Supported FEMA and NY State operations for Hurricane Sandy recovery",
      "Provided consultation for multimillion-dollar hospital reconstruction projects (Bellevue, Coney Island, Harlem)",
      "Developed and justified cost estimates for major infrastructure rebuilds",
    ],
  },
  {
    company: "CAO/Capital Projects Administration – Royal Engineers/Jacobs Engineers",
    role: "Project Manager & Construction Cost Estimator",
    period: "",
    responsibilities: [
      "Secured over $35 million in construction grant funding for City of New Orleans rebuilding projects",
      "Oversaw project closeouts, scope revisions, and cost justifications post Hurricanes Katrina, Rita, Ike, and Gustav",
    ],
  },
  {
    company: "NISTAC Dewberry Engineers",
    role: "FEMA – Hurricane Katrina/Rita Recovery\nLead Public Assistance Coordinator, Project Specialist, Consultant",
    period: "2005–2013",
    responsibilities: [
      "Supported CNO and HANO's $53M rebuilding projects and various municipal restoration and rebuilding projects by providing site inspections and formulating reimbursement grants.",
      "Formulated Damage Site Inspections and reimbursement grants for hospitals, public housing, and wastewater systems construction projects.",
    ],
  },
  {
    company: "Land Development, Residential and Commercial Construction",
    role: "General Contractor – BEBE & Hunt, Inc.",
    period: "1991–2005",
    responsibilities: [
      "Developed residential communities, commercial apartment complexes, individual site built new homes throughout Greensboro, NC and Guilford county NC",
    ],
  },
  {
    company: "Audit & Compliance",
    role: "Field Auditor, Investigator, and Wage & Hour Investigator",
    period: "1981–1988",
    responsibilities: [
      "Performed field audits for pension plan compliance (AFLCIO, AFSCME)",
      "Served as Investigator, Howard County Office of Human Rights – enforced Civil Rights and Fair Housing laws",
      "Conducted wage and hour investigations, Maryland Dept. of Labor – performed site audits and legal compliance enforcement",
    ],
  },
  {
    company: "Real Estate Agent/Broker",
    role: "NC, VA, MD\nCurrently Licensed in Maryland",
    period: "1984–Present",
    responsibilities: [],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-green-800 mb-4">Professional Experience</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Decades of expertise across construction management, disaster recovery,
            and infrastructure projects
          </p>
        </div>

        <div className="max-w-5xl mx-auto space-y-6">
          {positions.map((position, index) => (
            <Card
              key={index}
              className="p-6 bg-white border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-green-700" />
                  </div>
                </div>
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-gray-900">{position.company}</h3>
                      <p className="text-gray-700">{position.role}</p>
                    </div>
                    {position.period && (
                      <Badge variant="secondary" className="bg-green-100 text-green-800 self-start">
                        {position.period}
                      </Badge>
                    )}
                  </div>
                  {position.responsibilities.length > 0 && (
                    <ul className="space-y-2">
                      {position.responsibilities.map((responsibility, idx) => (
                        <li key={idx} className="text-gray-600 flex gap-2 text-sm">
                          <span className="text-green-600 mt-1">•</span>
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
