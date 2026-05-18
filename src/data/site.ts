import {
  Ambulance,
  ArrowRight,
  BadgeCheck,
  Bone,
  CalendarCheck,
  Camera,
  ClipboardCheck,
  ExternalLink,
  HeartPulse,
  Hotel,
  MapPin,
  Microscope,
  PawPrint,
  Phone,
  Scissors,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Syringe,
  Users,
} from "lucide-react";

export const brand = {
  name: "APC Pets Speciality Clinics",
  fullName: "APC Pets Speciality Clinics & Referral Care",
  location: "Kankurgachi / Phoolbagan, Kolkata",
  phone: "+91 8981081002",
  phoneHref: "tel:+918981081002",
  email: "info@apcpetsclinic.com",
  website: "https://apcpetsclinic.com/",
  instagram: "https://www.instagram.com/apcpetclinic/",
  facebook:
    "https://www.facebook.com/Apc-Pets-Speciality-Clinic-Referral-Care-925202020855886",
  map:
    "https://www.google.com/maps/search/?api=1&query=APC+Pets+Speciality+Clinics+Referal+Care+Kankurgachi+Kolkata",
};

export const navItems = [
  { label: "Services", href: "#services" },
  { label: "Care Model", href: "#features" },
  { label: "Founder", href: "#about" },
  { label: "Access", href: "#access" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const heroCards = [
  {
    icon: Ambulance,
    label: "Urgent care",
    value: "Call-first triage",
  },
  {
    icon: Microscope,
    label: "Clinical depth",
    value: "Diagnostics + surgery",
  },
  {
    icon: MapPin,
    label: "Local focus",
    value: "Kolkata branches",
  },
];

export const stats = [
  { value: "2007", label: "publicly stated start year", suffix: "" },
  { value: "3", label: "Kolkata branch signals found", suffix: "" },
  { value: "1", label: "primary number to clarify", suffix: "" },
  { value: "24", label: "emergency-care positioning", suffix: " hr" },
];

export const services = [
  {
    title: "Preventive care",
    description:
      "Vaccination, wellness checks, parasite prevention, nutrition advice, and routine follow-ups for Kolkata pet parents.",
    icon: Syringe,
  },
  {
    title: "Emergency response",
    description:
      "A call-led urgent care pathway that gives anxious owners a clear next step during time-sensitive pet health moments.",
    icon: Ambulance,
  },
  {
    title: "Diagnostics",
    description:
      "Position the clinic's diagnostic and referral capability as a trust marker before an owner fills a form or calls.",
    icon: Microscope,
  },
  {
    title: "Surgery support",
    description:
      "Surgical care can be presented with preparation, safety, recovery, and post-care guidance rather than generic service copy.",
    icon: HeartPulse,
  },
  {
    title: "Grooming",
    description:
      "A lighter conversion path for recurring grooming visits, linked back into preventive care and branch selection.",
    icon: Scissors,
  },
  {
    title: "Pet hotel and creche",
    description:
      "Boarding and creche services need a warm, reassuring presentation with contact-first enquiry flow.",
    icon: Hotel,
  },
];

export const features = [
  {
    title: "Branch-aware booking",
    description:
      "Clarifies Kankurgachi, Phoolbagan, Gariahat, Patuli, and Beleghata signals so pet parents know where to go.",
    icon: MapPin,
    className: "md:col-span-2",
  },
  {
    title: "Emergency intent capture",
    description:
      "Keeps the urgent call action visible without turning the whole page into an alarm bell.",
    icon: Phone,
    className: "",
  },
  {
    title: "Doctor-led trust",
    description:
      "Brings Dr. Aparajita Chakraborty Roy and the public 2007 history into the conversion path.",
    icon: BadgeCheck,
    className: "",
  },
  {
    title: "Local SEO cleanup",
    description:
      "Designs for consistent NAP, service keywords, map access, and branch pages instead of scattered directory signals.",
    icon: ClipboardCheck,
    className: "md:col-span-2",
  },
];

export const carePathways = [
  {
    title: "Urgent case pathway",
    eyebrow: "High-intent flow",
    description:
      "Call, confirm branch, share symptoms, arrive prepared. The mockup turns emergency search intent into a calm sequence.",
    icon: Ambulance,
  },
  {
    title: "Preventive care pathway",
    eyebrow: "Recurring visits",
    description:
      "Vaccination, wellness checks, dental care, nutrition, and follow-up reminders can become a repeat-care funnel.",
    icon: ShieldCheck,
  },
  {
    title: "Grooming and boarding pathway",
    eyebrow: "Lifestyle services",
    description:
      "Grooming and pet hotel enquiries get a softer visual lane with fast contact actions and branch clarity.",
    icon: Sparkles,
  },
];

export const trustSignals = [
  {
    title: "Founder signal",
    quote:
      "Public research identifies Dr. Aparajita Chakraborty Roy as founder / veterinary doctor.",
    source: "Official/public directory research",
  },
  {
    title: "Operating history",
    quote:
      "The official about page states the clinic started in 2007.",
    source: "APC website",
  },
  {
    title: "Service breadth",
    quote:
      "The public website positions APC around preventive care, emergency care, diagnostics, surgery, grooming, and boarding.",
    source: "APC website",
  },
];

export const faqs = [
  {
    question: "Is this the official APC Pets website?",
    answer:
      "No. This is a concept mockup by Pantechsoft for presentation and outreach. It is not affiliated with APC Pets Speciality Clinics & Referral Care.",
  },
  {
    question: "Why are some branch details phrased carefully?",
    answer:
      "The research found conflicting public address and branch signals, so this mockup uses branch-aware language and avoids presenting uncertain details as final facts.",
  },
  {
    question: "Does the page use real testimonials?",
    answer:
      "No invented testimonials are used. The trust cards are source-backed public research signals rather than fabricated client reviews.",
  },
  {
    question: "What is the main conversion goal?",
    answer:
      "A clearer call, WhatsApp, and appointment flow for urgent veterinary care, routine care, grooming, and boarding enquiries.",
  },
];

export const contactCards = [
  { label: "Call", value: brand.phone, href: brand.phoneHref, icon: Phone },
  { label: "Email", value: brand.email, href: `mailto:${brand.email}`, icon: CalendarCheck },
  { label: "Area", value: brand.location, href: brand.map, icon: MapPin },
];

export const footerLinks = [
  ...navItems,
  { label: "Official website", href: brand.website },
];

export const socials = [
  { label: "Instagram", href: brand.instagram, icon: Camera },
  { label: "Facebook", href: brand.facebook, icon: ExternalLink },
];

export const floatingActions = [
  { label: "Call urgent care", href: brand.phoneHref, icon: Phone },
  { label: "Book visit", href: "#contact", icon: ArrowRight },
];

export const petCareTags = [
  { label: "Vaccination", icon: Syringe },
  { label: "Dental care", icon: Bone },
  { label: "Grooming", icon: Scissors },
  { label: "Diagnostics", icon: Microscope },
  { label: "Referral care", icon: Stethoscope },
  { label: "Pet parents", icon: Users },
  { label: "Small animals", icon: PawPrint },
];
