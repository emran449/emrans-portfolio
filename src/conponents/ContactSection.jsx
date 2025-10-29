import {
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  Map,
  MapPin,
  Phone,
  Send,
  Twitter,
} from "lucide-react";
import React from "react";
import { CN } from "../lib/utils";

const ContactSection = () => {

  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);}
  return (
    <section
      id="contact"
      className="py-24 px-4 bg-secondary/30 relative text-foreground"
    >
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Get in <span className="text-primary">Touch</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          I'm always open to discussing new projects, creative ideas, or
          opportunities to be part of your visions. Feel free to reach out to me
          via email at{" "}
          <a
            href="mailto:your.email@example.com"
            className="text-primary underline"
          >
            your.email@example.com
          </a>
          .
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8 ">
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>

            <div className="space-y-6 justify-center">
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Mail className="w-6 h-6 text-primary mb-2" />
                </div>
                <div>
                  <h4 className=" font-medium">Email</h4>
                  <a href="mailto:emran44990@gmail.com">
                    <span className="text-muted-foreground hover:text-primary transition-color">
                      emran44990@gmail.com
                    </span>
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Phone className="w-6 h-6 text-primary mb-2" />
                </div>
                <div>
                  <h4 className=" font-medium">Phone</h4>
                  <a href="tel:+8801712345678">
                    <span className="text-muted-foreground hover:text-primary transition-color">
                      +8801712345678
                    </span>
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <MapPin className="w-6 h-6 text-primary mb-2" />
                </div>
                <div>
                  <h4 className=" font-medium">Location</h4>
                  <a
                    href="https://www.google.com/maps/place/Mymensingh,+Bangladesh"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span className="text-muted-foreground hover:text-primary transition-color">
                      Mymensingh, Bangladesh
                    </span>
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-8">
              <h4 className="font-medium mb-4">Connect With Me</h4>
              <div className="flex space-x-4 justify-center">
                <a href="#">
                  <Linkedin className="w-6 h-6 text-muted-foreground hover:text-primary transition-color" />
                </a>
                <a href="#">
                  <Facebook className="w-6 h-6 text-muted-foreground hover:text-primary transition-color" />
                </a>
                <a href="#">
                  <Twitter className="w-6 h-6 text-muted-foreground hover:text-primary transition-color" />
                </a>
                <a href="#">
                  <Instagram className="w-6 h-6 text-muted-foreground hover:text-primary transition-color" />
                </a>
              </div>
            </div>
          </div>

          <div className="bg-card p-8 rounded-lg shadow-xs">
            <h3 className="text-2xl font-semibold mb-6">Send a Message</h3>

            <form className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                  placeholder="Emran Hossain"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary"
                  placeholder="emran@gmail.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  className="w-full px-4 py-3 rounded-md border border-input bg-background focus:outline-hidden focus:ring-2 focus:ring-primary resize-none"
                  placeholder="Hi Emran, I would like to discuss..."
                />
              </div>
              <button type="submit"
               onClick={handleSubmit}
               disabled={isSubmitting}
               className={CN(
                "w-full px-6 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              )}>
                <span
                  className={CN(
                    "cosmic-button w-full flex items-center justify-center gap-2"
                  )}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <Send size={16} />
                </span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
