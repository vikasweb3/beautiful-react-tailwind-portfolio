import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Twitter,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import emailjs from "@emailjs/browser";


export const ContactSection = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  emailjs
    .sendForm(
      "service_byedqbs",
      "template_zq2dlua",
      e.target,
      "b3rSt_9-6cBp5sepH"
    )
    .then(
      () => {
        toast({
          title: "Message sent!",
          description: "Email successfully delivered.",
        });
        e.target.reset();
        setIsSubmitting(false);
      },
      (error) => {
        toast({
          title: "Error",
          description: "Something went wrong. Try again.",
        });
        setIsSubmitting(false);
        console.error(error);
      }
    );
};

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="section-spacing relative bg-section text-left">
      <div className="container">
        <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-2 lg:gap-16 xl:gap-20">
          <div className="min-w-0">
            <h2 id="contact-title" className="section-title">Get In Touch</h2>
            <p className="mt-4 max-w-md leading-relaxed text-muted-foreground sm:text-lg">
              Have a project in mind or want to collaborate? Feel free to reach out.
              I&apos;m always open to discussing new opportunities.
            </p>

            <h3 className="mt-8 mb-4 text-lg font-semibold sm:mt-10">
              Contact Information
            </h3>

            <div className="space-y-5">
              <div className="flex items-start gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Mail size={19} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-medium"> Email</h4>
                  <a
                    href="mailto:vikascoderr@gmail.com"
                    className="wrap-anywhere text-muted-foreground transition-colors hover:text-primary"
                  >
                    vikascoderr@gmail.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Phone size={19} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-medium"> Phone</h4>
                  <a
                    href="tel:+918510819897"
                    className="wrap-anywhere text-muted-foreground transition-colors hover:text-primary"
                  >
                    +91 8510819897
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin size={19} aria-hidden="true" />
                </div>
                <div>
                  <h4 className="font-medium"> Location</h4>
                  <span className="text-muted-foreground">
                    Delhi
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="font-medium mb-4"> Connect With Me</h4>
              <div className="flex flex-wrap gap-2">
                <a
                  className="icon-button"
                  aria-label="GitHub"
                  href="https://github.com/vikasweb3"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github aria-hidden="true" />
                </a>
                <a
                  className="icon-button"
                  aria-label="LinkedIn"
                  href="https://www.linkedin.com/in/vikas-b34397382/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin aria-hidden="true" />
                </a>
                <a
                  className="icon-button"
                  aria-label="X"
                  href="https://x.com/Vikas_WB3"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Twitter aria-hidden="true" />
                </a>
                <a
                  className="icon-button"
                  aria-label="Instagram"
                  href="https://www.instagram.com/vikascoder?igsh=MW84Zmk2bXZ2cWlkOQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="min-w-0 rounded-2xl border bg-card p-5 sm:p-7 lg:p-8">
            <h3 className="mb-6 text-2xl font-semibold tracking-tight">Send a Message</h3>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  {" "}
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="from_name"
                  required
                  autoComplete="name"
                  className="form-field"
                  placeholder="Vikas..."
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  {" "}
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="from_email"
                  required
                  autoComplete="email"
                  className="form-field"
                  placeholder="Sher@gmail.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  {" "}
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  className="form-field min-h-28 resize-y"
                  placeholder="Hello, I'd like to talk about..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="cosmic-button w-full sm:w-auto"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
