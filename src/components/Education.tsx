import { Card } from "./ui/card";
import { GraduationCap, Award, CheckCircle } from "lucide-react";

export function Education() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-green-800 mb-4">Education & Certifications</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Continuous professional development and industry certifications
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Education */}
          <Card className="p-8 bg-white border-gray-200 shadow-lg">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-green-700" />
              </div>
              <div>
                <h3 className="text-gray-900 mb-1">Education</h3>
                <p className="text-gray-600 text-sm">Academic credentials and coursework</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-gray-900 mb-1">Associate Degree in Accounting</p>
                <p className="text-gray-600 text-sm mb-2">
                  American Public University / American Military University (2019)
                </p>
                <div className="bg-gray-50 p-3 rounded">
                  <p className="text-gray-700 text-sm">
                    <span className="text-green-700">Coursework:</span> Construction Management,
                    FEMA Recovery Operations, OSHA & HAZWOPER
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Certifications */}
          <Card className="p-8 bg-white border-gray-200 shadow-lg">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-green-700" />
              </div>
              <div>
                <h3 className="text-gray-900 mb-1">Licenses & Certifications</h3>
                <p className="text-gray-600 text-sm">Professional credentials and qualifications</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700 text-sm">
                  Former NC Licensed General Contractor (#36460)
                </p>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700 text-sm">
                  NFIP Basic Agent Course (FIRA Compliant)
                </p>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700 text-sm">
                  MD Department of the Environment – Water Sample Certification (Active)
                </p>
              </div>
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <p className="text-gray-700 text-sm">
                  Licensed Real Estate Agent/Broker in Maryland
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Areas of Interest */}
        <div className="max-w-5xl mx-auto mt-8">
          <Card className="p-8 bg-gradient-to-br from-green-50 to-white border-green-200">
            <h3 className="text-gray-900 mb-4 text-center">Areas of Expertise & Interest</h3>
            <p className="text-gray-700 text-center leading-relaxed">
              Residential and commercial construction, emergency management, disaster
              recovery operations, and sustainable infrastructure development
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
}
