import { site } from "@/config/site";

/** A DRAFT. A real clinic needs its own policy, reviewed by a lawyer. */
export const privacy = {
  headline: "Your visit is your business.",
  intro: "A plain-language draft of how we’d look after your information.",
  sections: [
    {
      title: "What we keep",
      text: "Your contact details, health history, treatment notes, photos and payment records.",
    },
    {
      title: "Who sees it",
      text: "The people treating you and the staff who need it to do their job. We don’t sell your information.",
    },
    {
      title: "Your photos",
      text: "They stay in your record. We’d only show them to anyone else if you agreed in writing first, and you can change your mind about future use.",
    },
    {
      title: "Texts and emails",
      text: "We use them for appointments. You can stop marketing messages at any time.",
    },
    {
      title: "This website",
      text: "The booking form asks for your name, number and reason for visiting. Please keep medical details for your appointment.",
    },
    {
      title: "Your choices",
      text: "You can ask to see your records, get a copy, or ask us to correct a mistake.",
    },
    { title: "Questions", text: `Call ${site.contact.phone} or write to ${site.contact.email}.` },
  ],
  draftNote:
    "Draft for a demo site. A real clinic needs a privacy policy and, where HIPAA applies, a Notice of Privacy Practices, both reviewed by a lawyer.",
};
