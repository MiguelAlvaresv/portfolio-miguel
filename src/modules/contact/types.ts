export type ContactChannelId = "email" | "linkedin" | "whatsapp";

export type ContactChannel = {
  id: ContactChannelId;
  label: string;
  value: string;
  href: string | null;
};

export type ContactSubject = {
  id: string;
  label: string;
};

export type ContactContent = {
  simulated: true;
  kicker: string;
  title: string;
  summary: string;
  location: string;
  channels: ContactChannel[];
  subjects: ContactSubject[];
  privacy: string;
  submitLabel: string;
  submitUnavailable: string;
};
