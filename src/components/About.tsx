import { Card } from "./ui/card";
import { Award, Target, Lightbulb } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image */}
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1758518725921-1eb74ed293be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBvZmZpY2UlMjBjb25zdWx0YXRpb258ZW58MXx8fHwxNzYxNDg2NDU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Professional consultation"
              className="w-full h-[400px] object-cover rounded-lg shadow-lg"
            />
            <div className="absolute -bottom-6 -right-6 bg-green-700 text-white p-6 rounded-lg shadow-xl">
              <div className="text-4xl mb-1">25+</div>
              <div className="text-sm">Years of Experience</div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div>
            <h2 className="text-green-800 mb-6">About Hunt Construction Services</h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Hunt Construction Services LLC provides consulting and construction
              management services for residential and commercial projects. We specialize
              in inspections, permitting, and coordination with federal, state, and local
              agencies.
            </p>
            <p className="text-gray-700 mb-8 leading-relaxed">
              With over 25 years of experience, our work includes construction
              cost estimating, project formulation, and disaster recovery support. We have
              extensive experience working with FEMA and managing large-scale infrastructure
              projects across multiple states.
            </p>

            <div className="space-y-4">
              <Card className="p-4 border-l-4 border-green-600 bg-gray-50">
                <div className="flex items-start gap-3">
                  <Award className="w-6 h-6 text-green-700 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-gray-900 mb-1">Proven Expertise</h3>
                    <p className="text-gray-600 text-sm">
                      Extensive experience with Land development and roadway construction to state codes, FEMA disaster recovery projects, and major environmental projects.
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 border-l-4 border-green-600 bg-gray-50">
                <div className="flex items-start gap-3">
                  <Target className="w-6 h-6 text-green-700 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-gray-900 mb-1">Comprehensive Services</h3>
                    <p className="text-gray-600 text-sm">
                      From initial planning to project completion and closeout
                    </p>
                  </div>
                </div>
              </Card>

              <Card className="p-4 border-l-4 border-green-600 bg-gray-50">
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-6 h-6 text-green-700 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-gray-900 mb-1">Innovative Solutions</h3>
                    <p className="text-gray-600 text-sm">
                      Strategic approaches to complex construction and recovery challenges
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
