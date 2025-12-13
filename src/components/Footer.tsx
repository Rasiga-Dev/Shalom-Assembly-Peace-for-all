import {
  MapPin,
  Church,
  Heart,
  Phone,
  Mail,
  User
} from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        <div className="grid md:grid-cols-3 gap-8">
          
          {/* LEFT – CHURCH INFO */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Church className="w-8 h-8 text-blue-400" />
              <div>
                <h3 className="text-xl font-bold">Shalom Assembly</h3>
                <p className="text-sm text-gray-400">Tamil & Telugu Church</p>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Spreading the Word of God to every nook and corner of
              Vijayawada through the ministry of <strong>Peace For All</strong>.
            </p>
          </div>

          {/* MIDDLE – CONTACT DETAILS */}
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <MapPin className="w-5 h-5 mr-2 text-blue-400" />
              Contact Information
            </h3>

            <div className="text-gray-400 space-y-2 text-sm">
              <p className="font-semibold text-white">
                SHALOM ASSEMBLY
              </p>

              <p>Door No: 26-5-26, Ground Floor</p>
              <p>Maruthi Courier Building</p>
              <p>Gnanolive Street, Opp. Rotary Club</p>
              <p>Gandhi Nagar, Vijayawada</p>

              <div className="pt-3 space-y-2">
                <p className="flex items-center">
                  <User className="w-4 h-4 mr-2 text-blue-400" />
                  Ps. John Jebaseelan
                </p>

                <p className="flex items-center">
                  <Phone className="w-4 h-4 mr-2 text-blue-400" />
                  +91 98496 21090
                </p>

                <p className="flex items-center">
                  <Mail className="w-4 h-4 mr-2 text-blue-400" />
                  peaceforallpfa2017@gmail.com
                </p>

                <p className="flex items-center">
                  <Church className="w-4 h-4 mr-2 text-blue-400" />
                  Ministry: Peace For All
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT – PRAYER */}
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <Heart className="w-5 h-5 mr-2 text-blue-400" />
              Prayer Request
            </h3>

            <p className="text-gray-400 mb-4">
              Uphold us in your valuable prayers as we serve the Lord
              faithfully.
            </p>

            <div className="bg-blue-600 hover:bg-blue-700 transition p-4 rounded-lg text-center cursor-pointer">
              <p className="font-semibold"><a href="/contact">Join Us for Prayer</a></p>
              <p className="text-sm text-blue-100 mt-1">
                Sundays at 10:00 AM & 6:00 PM
              </p>
            </div>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Peace For All - Shalom Assembly Tamil & Telugu Church.
            All rights reserved.
          </p>

          <p className="text-gray-500 text-xs mt-2 italic">
            “For where two or three gather in my name, there am I with them.”
            — Matthew 18:20
          </p>
        </div>

      </div>
    </footer>
  );
}
