import { ContactChannels } from "@/modules/contact/components/contact-channels";
import { ContactForm } from "@/modules/contact/components/contact-form";
import { contactContent } from "@/modules/contact/data/contact-content";

export function ContactView() {
  return (
    <div className="bg-background">
      <div className="mx-auto grid max-w-[var(--container-wide)] grid-cols-1 lg:grid-cols-2">
        <div className="relative px-5 pt-28 pb-10 md:px-8 lg:px-16 lg:pt-36 lg:pb-8">
          <div className="mx-auto max-w-xl lg:mx-0 lg:max-w-lg">
            <p className="text-muted-foreground font-mono text-xs tracking-[0.18em] uppercase">
              {contactContent.kicker}
            </p>
            <h1 className="font-display mt-4 text-[length:var(--text-h1-size)] leading-none font-semibold tracking-tight text-pretty">
              {contactContent.title}
            </h1>
            <p className="text-muted-foreground mt-6 text-lg/8">
              {contactContent.summary}
            </p>
          </div>
        </div>
        <div className="px-5 pt-4 pb-10 md:px-8 lg:row-span-2 lg:px-16 lg:py-36">
          <div className="mx-auto max-w-xl lg:mr-0 lg:max-w-lg">
            <ContactForm />
          </div>
        </div>
        <div className="relative px-5 pt-2 pb-24 md:px-8 lg:px-16 lg:pt-4 lg:pb-36">
          <div className="mx-auto max-w-xl lg:mx-0 lg:max-w-lg">
            <ContactChannels />
          </div>
        </div>
      </div>
    </div>
  );
}
