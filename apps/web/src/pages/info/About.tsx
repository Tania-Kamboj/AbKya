import { Link } from "react-router";
import { Doc, List, n } from "../../features/info/components/Doc";

export const About = () => (
  <Doc
    title="About"
    heading={<>Your career decision deserves a <em>direction</em></>}
    intro={`${n} is for students who have just finished Class 10 or 12 and feel buried under endless career options. We help you explore the paths that match your interests, subjects and goals.`}
    sections={[
      ["The problem", (
        <>
          <p>Finishing 10th or 12th is exciting, until everyone asks what you want to do next. The stream, degree or career you pick can shape many years of your life.</p>
          <p>The internet has plenty of information, but it is scattered. You find random options, get more confused, and cannot tell whether a choice really fits your interests.</p>
        </>
      )],
      ["Why we built this", (
        <blockquote className="border-l-4 border-accent pl-4 font-display text-xl italic">
          “Many students get no guidance about what to do next. We built {n} to help those who are where we were years ago.”
        </blockquote>
      )],
      ["Our vision", <p key="vision">Whether you studied, or want to study, PCM, PCB, PCMB, Commerce or Arts, your way forward should be clear until you reach where you want to be.</p>],
      ["What you can know before you decide", (
        <>
          <List items={["What you will study", "Which exams you need to clear", "What kind of jobs it can lead to"]} />
          <p>Know these before you put your time and money into a course.</p>
        </>
      )],
      ["Our promise", <List key="promise" items={["We do not push you towards any college or paid course.", "We do not show ads or sell your data.", "It is free for students.", "The final choice is always yours."]} />],
      ["Start exploring", (
        <div className="flex flex-wrap gap-3">
          <Link to="/after-10th" className="btn btn-primary">Start after 10th</Link>
          <Link to="/after-12th" className="btn btn-secondary">Start after 12th</Link>
          <Link to="/sources" className="btn btn-ghost">How we check data</Link>
        </div>
      )],
    ]}
  />
);
