import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Phone, Mail, MapPin } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-green-800 mb-4">Get In Touch</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ready to start your project? Contact us today for a consultation
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Contact Information */}
            <div className="space-y-6">
              <Card className="p-6 bg-white border-gray-200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-green-700" />
                  </div>
                  <div>
                    <h3 className="text-gray-900 mb-1">Phone</h3>
                    <a href="tel:443-651-9379" className="text-green-700 hover:text-green-800">
                      443-651-9379
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-white border-gray-200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-green-700" />
                  </div>
                  <div>
                    <h3 className="text-gray-900 mb-1">Email</h3>
                    <a href="mailto:james@huntconstructionservicesllc.com" className="text-green-700 hover:text-green-800">
                      james@huntconstructionservicesllc.com
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 bg-white border-gray-200">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-green-700" />
                  </div>
                  <div>
                    <h3 className="text-gray-900 mb-1">Location</h3>
                    <p className="text-gray-600">
                      9401 D'Arcy Place<br />
                      Upper Marlboro, MD 20774
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            {/* CTA Card */}
            <Card className="p-8 bg-gradient-to-br from-green-700 to-green-800 text-white border-0">
              <h3 className="text-white mb-4">Schedule a Consultation</h3>
              <p className="text-green-100 mb-6">
                Let's discuss your construction project needs. With over 25 years of
                experience, we're ready to help you succeed.
              </p>
              <div className="space-y-4">
                <a href="mailto:james@huntconstructionservicesllc.com" className="block">
                  <Button className="w-full bg-white hover:bg-gray-100 font-semibold" style={{ color: '#166534' }}>
                    Book Now
                  </Button>
                </a>
                <a href="tel:443-651-9379" className="block">
                  <Button variant="outline" className="w-full border-2 border-white bg-white hover:bg-green-700 font-semibold" style={{ color: '#166534' }}>
                    Call Us Today
                  </Button>
                </a>
              </div>
              <div className="mt-6 pt-6 border-t border-green-600">
                <p className="text-green-100 text-sm text-center">
                  Licensed and insured • Serving Maryland and beyond
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}