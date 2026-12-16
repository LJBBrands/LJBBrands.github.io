import SectionHeader from "../SectionHeader";
import { brandLine, platformRoadmap } from "../../data/awyContent";

const questions = [
  {
    question: "What Is Awy?",
    answer: `Awy is a social app in development for Connections, chronological content, conversations, shared-interest Lounges, and personal expression. ${brandLine}`,
  },
  {
    question: "What Can I Explore on This Page?",
    answer:
      "Browse authentic iPhone Air and iPhone Duo development previews. The Duo gallery includes Home, Spaces, Strings and Profile Studio layouts. The Air gallery also includes Lounges, Canvas and the Ripple writing interface. Events and Challenges are labeled design previews with sample data. These previews do not announce a public release.",
  },
  {
    question: "What Is Ripple?",
    answer:
      "Ripple is being built for original writing and sharing links. Its composer has a title, room for up to 500 words, and an optional external link. The writing interface is shown here as a development preview; publication and the reading feed are still being validated.",
  },
  {
    question: "Which Platforms Are Planned?",
    answer: `${platformRoadmap} Awy is in development, and an external beta is not available yet. Release dates have not been announced.`,
  },
  {
    question: "Can I Try Awy Now?",
    answer:
      "Awy is in development. An external beta is not available yet. You can register interest or request development updates; this does not provide immediate access or reserve a beta place.",
  },
  {
    question: "How Are Connections and Consent Being Designed?",
    answer:
      "Awy is being built around Connections and chronological content, with separate consent choices for messaging and personal spaces.",
  },
  {
    question: "Who Is Awy For?",
    answer:
      "Awy is for adults 18 and older who want more intentional ways to connect. See the Terms and Privacy Policy for details about using the app.",
  },
  {
    question: "Where Can I Ask About Investing or Partnerships?",
    answer:
      "Use the investor inquiry option below to introduce yourself and describe your interest in Awy. You can ask about the product, potential partnerships, or a conversation with the founder.",
  },
];

export default function Questions({ theme }) {
  return (
    <section
      id="questions"
      aria-labelledby="questions-heading"
      className="mx-auto max-w-6xl scroll-mt-24 pb-16 sm:pb-20"
    >
      <SectionHeader
        theme={theme}
        kicker="Questions"
        title="A Little More About Awy."
        titleId="questions-heading"
      />
      <div className="glass-panel questions-panel divide-y divide-white/10">
        {questions.map(({ question, answer }) => (
          <details key={question} className="group py-1">
            <summary className="flex min-h-[56px] cursor-pointer items-center justify-between gap-6 py-4 text-base font-medium text-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              {question}
              <span
                aria-hidden="true"
                className="text-xl text-white/60 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="max-w-3xl pb-5 pr-8 text-base leading-7 text-white/70">
              {answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
