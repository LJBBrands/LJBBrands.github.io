import { platformRoadmap } from "../../data/awyContent";

const questions = [
  {
    question: "What Is Awy?",
    answer:
      "Awy is a social app in development for Connections, chronological content, conversations, shared-interest Lounges, and personal expression.",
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

export default function Questions() {
  return (
    <section
      id="questions"
      aria-labelledby="questions-heading"
      className="site-width site-section site-section--narrow"
    >
      <h2 id="questions-heading">A Little More About Awy.</h2>
      <div className="questions-panel divide-y divide-white/10">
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
