import SidebarCard from "@/components/ui/SidebarCard";
import { Clock, Earth, Home, Mail, Phone } from "lucide-react";

const ContactPage = () => {
  return (
    <div className="container mx-auto px-4 ">
      <div className="flex lg:flex-row md:flex-row flex-col py-5 gap-5 md:gap-8 justify-between items-stretch">
        {/* contact info */}
        <div className="w-full md:w-1/3 border rounded border-gray-300">
          <SidebarCard title="Address" isBordered={false}>
            <div className="p-4">
              <ul className=" flex flex-col gap-6">
                <li className="flex justify-start items-start gap-3 hover:gap-5 transition-all duration-300 hover:font-semibold hover:text-primary ">
                  <Home className="size-6 text-primary" /> Jhenaidah, Bangladesh
                </li>
                <li className="flex justify-start items-start gap-3 hover:gap-5 transition-all duration-300 hover:font-semibold hover:text-primary ">
                  <Phone className="size-6 text-primary" />
                  01908309169
                </li>
                <li className="flex justify-start items-start gap-3 hover:gap-5 transition-all duration-300 hover:font-semibold hover:text-primary ">
                  <Mail className="size-6 text-primary" />
                  jhenidahdistrictbar@gmail.com
                </li>
                <li className="flex justify-start items-start gap-3 hover:gap-5 transition-all duration-300 hover:font-semibold hover:text-primary ">
                  <Earth className="size-6 text-primary" />
                  www.jhenaidahbarassociation.com
                </li>
                <li className="flex justify-start items-start gap-3 hover:gap-5 transition-all duration-300 hover:font-semibold hover:text-primary ">
                  <Clock className="size-6 text-primary" /> 10:00 AM - 4:00 PM
                </li>
              </ul>
            </div>
          </SidebarCard>
        </div>
        {/* contact form */}
        <div className="w-full md:w-2/3 border rounded border-gray-300">
          <SidebarCard title="Contact Form" isBordered={false}>
            <div>
              <form className="space-y-4 px-4 py-2 ">
                {/* <!-- Name Input --> */}
                <div className="flex items-center space-x-5">
                  <label
                    htmlFor="name"
                    className="text-primary font-bold w-24 text-end"
                  >
                    Name :
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="memberId"
                    placeholder="Name"
                    required
                    className="flex-1 border border-gray-300 rounded-md px-2 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div className="flex items-center space-x-5">
                  <label
                    htmlFor="email"
                    className="text-primary font-bold w-24 text-end"
                  >
                    E-Mail :
                  </label>
                  <input
                    id="email"
                    type="text"
                    name="email"
                    placeholder="E-Mail"
                    className="flex-1 border border-gray-300 rounded-md px-2 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div className="flex items-center space-x-5">
                  <label
                    htmlFor="subject"
                    className="text-primary font-bold w-24 text-end"
                  >
                    Subject :
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    placeholder="Subject"
                    className="flex-1 border border-gray-300 rounded-md px-2 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>
                <div className="flex items-center space-x-5">
                  <label
                    htmlFor="message"
                    className="text-primary font-bold w-24 text-end"
                  >
                    Message :
                  </label>
                  <textarea
                    rows={2}
                    id="message"
                    name="message"
                    placeholder="Message"
                    className="flex-1 border border-gray-300 rounded-md px-2 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  />
                </div>

                {/* <!-- Submit Button --> */}
                <div className="flex justify-center my-2">
                  <button className="bg-accent border border-primary text-primary hover:bg-primary transition-all duration-300 px-4 py-2 rounded-lg font-semibold hover:text-white">
                    Send
                  </button>
                </div>
              </form>
            </div>
          </SidebarCard>
        </div>
      </div>

      {/* map */}
      {/* <div className="w-full ">
        <SidebarCard title="Google Map" isBordered={false}>
          <div></div>
        </SidebarCard>
      </div> */}
    </div>
  );
};

export default ContactPage;
