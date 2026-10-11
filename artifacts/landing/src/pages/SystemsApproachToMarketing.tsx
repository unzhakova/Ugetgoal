import { useEffect, useState, type ReactNode } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type QuizAnswer = {
  text: string;
  feedback?: string;
};

type QuizQuestion = {
  question: string;
  answers: QuizAnswer[];
  correctAnswer: number;
};

type QuizResult = {
  title: string;
  text?: string;
};

type QuizDefinition = {
  title: string;
  description: string;
  questions: QuizQuestion[];
  results: [QuizResult, QuizResult];
};

const ANALYSIS_QUIZ: QuizDefinition = {
  title: "ANALYSIS OR SYNTHESIS?",
  description: "The test will help you understand which method you should use",
  questions: [
    "Do you know what result you want to get in one year?",
    "Do you know what profit this result could give you?",
    "Do you know other ways to get this result?",
    "Do you know why social media marketing is an optimal way to achieve this result?",
    "Do you know what kind of resources you need to achieve this result?",
    "Do you know how many resources you need to achieve a result?",
    "Do you know what you have that could make an expected result possible?",
    "Do you know which indicators will show that you've achieved an expected result?",
  ].map((question) => ({
    question,
    correctAnswer: 0,
    answers: [{ text: "Yes" }, { text: "No" }],
  })),
  results: [
    {
      title: 'You got more "no" answers',
      text: "You don't know what you want to get in detail. First you need to form a vision of the result specifically. The questions above and chapters of this course will help you. Only after this you can analyze something and make the right conclusions.",
    },
    {
      title: 'You got more "yes" answers than "no" answers',
      text: "You already know what you want to get in detail. You can analyze some parts of the marketing process, and you have enough information to make the right conclusions.",
    },
  ],
};

const SYSTEMS_QUIZ: QuizDefinition = {
  title: "SYSTEMS",
  description:
    "Let's train to make conclusions. Each of the tasks below describes a situation (some of the system parameters) and conclusion (system's output signal) in the tasks below. You need to choose if this conclusion is correct or not. You should use the information specified in the task only.",
  questions: [
    {
      question:
        "There is a surf camp in Morocco, which has a good working marketing model for Europe. Conclusion: it needs just to translate all materials to Russian and start the same advertising campaign that targets Russia for entering the Russian market. The results will be the same.",
      correctAnswer: 1,
      answers: [
        {
          text: "Yes",
          feedback:
            'The correct answer is "No". Maybe yes, but maybe no. The external environment will change so most likely internal connections will change too. It means some internal elements or connections will influence output in a different way. It means the same resources and methods will bring different results.',
        },
        {
          text: "No",
          feedback:
            "Maybe yes, but maybe no. The external environment will change so most likely internal connections will change too. It means some internal elements or connections will influence output in a different way. It means the same resources and methods will bring different results.",
        },
      ],
    },
    {
      question:
        "You had a startup idea and wanted to build it. You've done competitors analysis and have figured out that there are successful companies in the same field on the market. Conclusion: you shouldn't start developing this idea because this place on the market is already taken, you won't succeed.",
      correctAnswer: 1,
      answers: [
        {
          text: "Yes",
          feedback:
            'The correct answer is "No". Maybe yes, but maybe no. It depends on 1) do current offers cover all demand 2) how different is your product from others. If the difference is big then there is another market with other rules, competitors, audience, and results.',
        },
        {
          text: "No",
          feedback:
            "Maybe yes, but maybe no. It depends on 1) do current offers cover all demand 2) how different is your product from others. If the difference is big then there is another market with other rules, competitors, audience, and results.",
        },
      ],
    },
    {
      question:
        "You grow a tropical ficus at home. It grows well, it has all it needs, it looks beautiful. You buy a new tropical plant - Medinilla. Conclusion: Medinilla will grow well too if you treat it the same as a ficus.",
      correctAnswer: 1,
      answers: [
        {
          text: "Yes",
          feedback:
            'The correct answer is "No". You\'ve changed the main element in this system and now you need to check what input this system needs to give the same output. Medinilla is a very moody flower and requires more attention than ficus. Probably Medinilla will die if you grow it in the same conditions as the ficus.',
        },
        {
          text: "No",
          feedback:
            "You've changed the main element in this system and now you need to check what input this system needs to give the same output. Medinilla is a very moody flower and requires more attention than ficus. Probably Medinilla will die if you grow it in the same conditions as the ficus.",
        },
      ],
    },
    {
      question:
        "You've gone on vacation and have seen a beautiful cactus and you want one like it at home. You know how much water this cactus needs, how often you need to water it, that it requires a 12-hours sun day. Your home has a south-facing window with more than 12-hours of sunlight. Conclusion: this cactus will grow well if you water it according to the instructions.",
      correctAnswer: 0,
      answers: [
        {
          text: "Yes",
          feedback:
            "There is a connection between parameters and output so we can make the right conclusion (of course, if we don't also consider pets, pests, accidental events, and emergencies here",
        },
        {
          text: "No",
          feedback:
            'The correct answer is "Yes". There is a connection between parameters and output so we can make the right conclusion (of course, if we don\'t also consider pets, pests, accidental events, and emergencies here',
        },
      ],
    },
  ],
  results: [{ title: "Train it more" }, { title: "You're doing good" }],
};

const HIERARCHY_QUIZ: QuizDefinition = {
  title: "SYSTEM HIERARCHY",
  description:
    "Each of the tasks describes two systems, you need to define hierarchy: whether one surely is a part of the other or they may have a different type of connection.",
  questions: [
    {
      question: "System 1: a cup of tea\nSystem 2: a table in a cafe with a cup of tea",
      correctAnswer: 0,
      answers: [
        { text: "System 1 is a part of System 2" },
        { text: "System 2 is a part of System 1" },
        { text: "Other" },
      ],
    },
    {
      question: "System 1: a cup of tea\nSystem 2: a random cafe",
      correctAnswer: 2,
      answers: [
        {
          text: "System 1 is a part of System 2",
          feedback:
            'The correct answer is "Other". This random cafe may have a cup of tea as a subsystem or not. It may have a different cup of tea as a subsystem. We haven\'t enough information.',
        },
        {
          text: "System 2 is a part of System 1",
          feedback:
            'The correct answer is "Other". This random cafe may have a cup of tea as a subsystem or not. It may have a different cup of tea as a subsystem. We haven\'t enough information.',
        },
        {
          text: "Other",
          feedback:
            "This random cafe may have a cup of tea as a subsystem or not. It may have a different cup of tea as a subsystem. We haven't enough information.",
        },
      ],
    },
    {
      question:
        "System 1: Your account in the social media network\nSystem 2: The entire social media network",
      correctAnswer: 0,
      answers: [
        { text: "System 1 is a part of System 2" },
        { text: "System 2 is a part of System 1" },
        { text: "Other" },
      ],
    },
    {
      question:
        "System 1: Your account in the social media network\nSystem 2: Your competitor's account in the same social media network",
      correctAnswer: 2,
      answers: [
        {
          text: "System 1 is a part of System 2",
          feedback:
            'The correct answer is "Other". These systems may be connected but they definitely aren\'t a part of each other.',
        },
        {
          text: "System 2 is a part of System 1",
          feedback:
            'The correct answer is "Other". These systems may be connected but they definitely aren\'t a part of each other.',
        },
        {
          text: "Other",
          feedback: "These systems may be connected but they definitely aren't a part of each other.",
        },
      ],
    },
    {
      question:
        "System 1: Your account in the social media network\nSystem 2: You",
      correctAnswer: 2,
      answers: [
        {
          text: "System 1 is a part of System 2",
          feedback:
            'The correct answer is "Other". You are part of your account if we consider you as an actor in the whole marketing process and you create something for making your account better. Your account is a part of you (as a system) if we consider an account like a component of your whole life and a tool for something you need. You and your account are not a part of each other if we consider them as separate parts of a bigger system that are connected but not nested.',
        },
        {
          text: "System 2 is a part of System 1",
          feedback:
            'The correct answer is "Other". You are part of your account if we consider you as an actor in the whole marketing process and you create something for making your account better. Your account is a part of you (as a system) if we consider an account like a component of your whole life and a tool for something you need. You and your account are not a part of each other if we consider them as separate parts of a bigger system that are connected but not nested.',
        },
        {
          text: "Other",
          feedback:
            "You are part of your account if we consider you as an actor in the whole marketing process and you create something for making your account better. Your account is a part of you (as a system) if we consider an account like a component of your whole life and a tool for something you need. You and your account are not a part of each other if we consider them as separate parts of a bigger system that are connected but not nested.",
        },
      ],
    },
  ],
  results: [
    {
      title: 'You got more "no" answers',
      text: "You don't know what you want to get in detail. First you need to form a vision of the result specifically. The questions above and chapters of this course will help you. Only after this you can analyze something and make the right conclusions.",
    },
    {
      title: 'You got more "yes" answers than "no" answers',
      text: "You already know what you want to get in detail. You can analyze some parts of the marketing process, and you have enough information to make the right conclusions.",
    },
  ],
};

const CHAPTERS = [
  ["problem", "A PROBLEM"],
  ["analysis", "ANALYSIS VS SYNTHESIS"],
  ["systems", "SYSTEMS AND SYSTEMS THEORY"],
  ["connections", "SYSTEM CONNECTIONS"],
  ["hierarchy", "SYSTEM HIERARCHY"],
  ["energy", "СONVERSATION OF ENERGY"],
  ["stability", "STEADINESS AND STABILITY"],
  ["capacity", "CAPACITY"],
  ["conformity", "CONFORMITY"],
  ["model", "THE SOCIAL MEDIA MARKETING MODEL"],
] as const;

type ChapterId = (typeof CHAPTERS)[number][0];

function QuizCard({ quiz }: { quiz: QuizDefinition }) {
  const [open, setOpen] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResult, setShowResult] = useState(false);

  const question = quiz.questions[questionIndex];
  const selectedAnswer = answers[questionIndex];
  const correctAnswers = answers.reduce(
    (total, answer, index) => total + Number(answer === quiz.questions[index].correctAnswer),
    0,
  );
  const result = quiz.results[correctAnswers > quiz.questions.length / 2 ? 1 : 0];

  function resetQuiz() {
    setQuestionIndex(0);
    setAnswers([]);
    setShowResult(false);
  }

  function handleOpenChange(nextOpen: boolean) {
    setOpen(nextOpen);
    if (!nextOpen) resetQuiz();
  }

  function selectAnswer(answerIndex: number) {
    setAnswers((current) => {
      const next = [...current];
      next[questionIndex] = answerIndex;
      return next;
    });
  }

  function goBack() {
    if (showResult) {
      setShowResult(false);
      setQuestionIndex(quiz.questions.length - 1);
      return;
    }
    setQuestionIndex((current) => Math.max(0, current - 1));
  }

  function goNext() {
    if (selectedAnswer === undefined) return;
    if (questionIndex === quiz.questions.length - 1) {
      setShowResult(true);
      return;
    }
    setQuestionIndex((current) => current + 1);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <div className="course-quiz-card">
        <div>
          <span className="course-kicker">Quiz</span>
          <h3>{quiz.title}</h3>
          <p>{quiz.description}</p>
        </div>
        <DialogTrigger asChild>
          <button className="course-button" type="button">
            Take the quiz
          </button>
        </DialogTrigger>
      </div>

      <DialogContent className="course-quiz-dialog">
        {showResult ? (
          <div className="course-quiz-result">
            <span className="course-kicker">Result</span>
            <DialogTitle className="course-quiz-title">{result.title}</DialogTitle>
            {result.text ? (
              <DialogDescription className="course-quiz-result-text">
                {result.text}
              </DialogDescription>
            ) : null}
            <div className="course-quiz-actions">
              <button className="course-button course-button--secondary" type="button" onClick={goBack}>
                Back
              </button>
              <DialogClose asChild>
                <button className="course-button" type="button">
                  Return to course
                </button>
              </DialogClose>
            </div>
          </div>
        ) : (
          <div className="course-quiz-step">
            <div className="course-quiz-progress" aria-live="polite">
              {questionIndex + 1} / {quiz.questions.length}
            </div>
            <DialogTitle className="course-quiz-title">{question.question}</DialogTitle>
            <DialogDescription className="course-quiz-context">
              {quiz.title}
            </DialogDescription>
            <div className="course-quiz-answers" role="radiogroup" aria-label={question.question}>
              {question.answers.map((answer, answerIndex) => (
                <button
                  className={`course-quiz-answer${
                    selectedAnswer === answerIndex ? " course-quiz-answer--selected" : ""
                  }`}
                  key={answer.text}
                  type="button"
                  role="radio"
                  aria-checked={selectedAnswer === answerIndex}
                  onClick={() => selectAnswer(answerIndex)}
                >
                  <span className="course-quiz-radio" aria-hidden="true" />
                  {answer.text}
                </button>
              ))}
            </div>
            {selectedAnswer !== undefined && question.answers[selectedAnswer].feedback ? (
              <p className="course-quiz-feedback" aria-live="polite">
                {question.answers[selectedAnswer].feedback}
              </p>
            ) : null}
            <div className="course-quiz-actions">
              <button
                className="course-button course-button--secondary"
                type="button"
                onClick={goBack}
                disabled={questionIndex === 0}
              >
                Back
              </button>
              <button
                className="course-button"
                type="button"
                onClick={goNext}
                disabled={selectedAnswer === undefined}
              >
                {questionIndex === quiz.questions.length - 1 ? "See result" : "Next"}
              </button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Exercise({ children }: { children: ReactNode }) {
  return (
    <aside className="course-exercise">
      <span className="course-kicker">Exercise</span>
      {children}
    </aside>
  );
}

export default function SystemsApproachToMarketing() {
  const [activeChapter, setActiveChapter] = useState<ChapterId>(CHAPTERS[0][0]);

  useEffect(() => {
    const sections = CHAPTERS.map(([id]) => document.getElementById(id)).filter(
      (section): section is HTMLElement => Boolean(section),
    );
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActiveChapter(visible.target.id as ChapterId);
      },
      { rootMargin: "-18% 0px -68% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const activeIndex = CHAPTERS.findIndex(([id]) => id === activeChapter);

  function goToChapter(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.history.replaceState(null, "", `#${id}`);
  }

  return (
    <main className="course-page">
      <header className="course-intro">
        <span className="course-kicker">Course</span>
        <h1>A SYSTEMS APPROACH TO MARKETING</h1>
        <p>
          I guarantee that you won't get a good result if you copy another's working method and
          apply it to your social media account or campaign. Why? Because the systems are
          different: there are different input or output signals, environment, inside or outside
          connections, groups of elements, etc. I'll explain what it means in this short text
          course based on cybernetics, system theory, control theory, system analysis.
        </p>
      </header>

      <div className="course-mobile-nav">
        <label htmlFor="course-chapter-select">
          Chapter {activeIndex + 1} of {CHAPTERS.length}
        </label>
        <select
          id="course-chapter-select"
          value={activeChapter}
          onChange={(event) => goToChapter(event.target.value)}
        >
          {CHAPTERS.map(([id, title], index) => (
            <option value={id} key={id}>
              {index + 1}. {title}
            </option>
          ))}
        </select>
      </div>

      <div className="course-layout">
        <nav className="course-sidebar" aria-label="Course chapters">
          <ol>
            {CHAPTERS.map(([id, title], index) => (
              <li key={id}>
                <a
                  className={activeChapter === id ? "is-active" : undefined}
                  href={`#${id}`}
                  aria-current={activeChapter === id ? "location" : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    goToChapter(id);
                  }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="course-content">
          <section className="course-chapter" id="problem">
            <span className="course-kicker">Chapter 1</span>
            <h2>A PROBLEM</h2>
            <p>
              Frequently, requests to the marketing team are like people bringing us puzzle pieces
              and asking "I have this puzzle piece. Can you tell me what is wrong with it?" For a
              marketer to provide an answer, the marketer must first ask:
            </p>
            <ul>
              <li>What kind of puzzle do you want to insert the puzzle piece?</li>
              <li>Why did you decide that something was wrong with the puzzle piece?</li>
              <li>Have you already tried to do something else?</li>
            </ul>
            <p>
              A puzzle piece may be fine on its own, but the problem lies in the connections
              between the piece and the puzzle you want to insert it in.
            </p>
            <p>
              Similarly, the statement "my account doesn't bring sales" is not true. A more
              accurate statement may be "I go out to some audience through this account and want to
              make this much sales for this product, but it doesn't happen".
            </p>
            <p>
              You always should start marketing work with a clearly defined problem. A good
              description of a problem is half of its solution.
            </p>
            <Exercise>
              <p>Write down the one main problem in this way:</p>
              <ul>
                <li>the first element</li>
                <li>the second element</li>
                <li>the connection between the two elements with a defined metric.</li>
              </ul>
              <p>
                Each element may consist of several parts but should have specific (numerable if
                possible) parameter values.
              </p>
            </Exercise>
          </section>

          <section className="course-chapter" id="analysis">
            <span className="course-kicker">Chapter 2</span>
            <h2>ANALYSIS VS SYNTHESIS</h2>
            <p>
              Usually, any social media marketing work starts with an analysis of the target
              audience, competitor analysis, and analysis of the product's strong and weak sides.
              We divide this garden into its elements and begin to understand that there are pieces
              of cucumber, there are cherry tomatoes. But what do we wanna cook?
            </p>
            <p>
              Do you remember deduction and induction from Sherlock? They are different methods.
              You need to taking the thing apart if you want to understand how it works. And you
              have to put together something whole and don't have extra details if you have only
              pieces. God forbid mixing the methods up!
            </p>
            <QuizCard quiz={ANALYSIS_QUIZ} />
          </section>

          <section className="course-chapter" id="systems">
            <span className="course-kicker">Chapter 3</span>
            <h2>SYSTEMS AND SYSTEMS THEORY</h2>
            <p>
              Pieces of cucumber and cherry tomatoes are the elements of a system. If we put them
              in one bowl and add the olive oil, it becomes a salad. If we fry tomatoes and add
              eggs, then we will get scrambled eggs. If we put them on a toast, it will be avocado
              toast from the Moroccan French cafe.
            </p>
            <p>
              Each of these systems has unique properties, for instance, only scrambled eggs are
              hot. Each of these systems requires unique resources: time, tools, additional
              ingredients. Each of these systems has a unique way of communicating with the
              external environment. And if we take a method from one system and put it in the other
              system, it may destroy the dish.
            </p>
            <p>
              How can you answer if you need to fry tomatoes if you don't know what you wanna get?
              It's positive for eggs and negative for a salad. How can you draw a conclusion based
              on your competitor knowledge if you don't know what you want? Should you make games /
              polls / giveaways in an account? Should you create multiple stories? Should you try
              to get the audience to provide comments? There is no correct answer without
              understanding how exactly each parameter influences your expected result.
            </p>
            <p>Let's shift to the theory part.</p>
            <p>
              A system is a group of interrelated elements that act with a common goal. A system
              has input (like firewood) and output signals (like light and heat). Therefore, the
              main task of a system is transforming an input signal to output. Firewood became a
              warmth. A cucumber became a salad. Time and money became a growth of sales (and more
              money as a result).
            </p>
            <QuizCard quiz={SYSTEMS_QUIZ} />
          </section>

          <section className="course-chapter" id="connections">
            <span className="course-kicker">Chapter 4</span>
            <h2>SYSTEM CONNECTIONS</h2>
            <p>
              If we only have sugar and water, we can make wet sugar, sweet water, syrup, sherbet,
              or caramel.
            </p>
            <p>
              A man, a woman, and a teenager could be a family, coworkers, a boss and subordinates,
              camp counselors and a child. Two electrical elements could be parallel or serial
              connected. If one of them is broken, then a resulting circuit will or will not work
              depending on the type of connection.
            </p>
            <p>
              Not only a group of elements is important here, but also a method connecting them.
              What place in the whole system does each element take? What task does it have? What
              signal does this element have to transfer to the next one? How will the next element
              use the output of the current one?
            </p>
            <p>
              Also, the places in a system where you will most frequently find any reasons for
              problems are connections between elements. In social media connections most often
              are represented by conversion rates.
            </p>
            <Exercise>
              <p>
                Write down all the elements in your social media system: you, other people, account,
                ads manager, landing page, etc. And then try drawing a scheme: how are all of these
                elements connected? What relations do they have? What connections does each element
                have? Is this connection mandatory or optional? Is this relation unidirectional or
                bidirectional?
              </p>
            </Exercise>
          </section>

          <section className="course-chapter" id="hierarchy">
            <span className="course-kicker">Chapter 5</span>
            <h2>SYSTEM HIERARCHY</h2>
            <p>Every system consists of other systems. And every system is a part of a bigger system.</p>
            <p>
              Climb one level higher and look at your system as a part of something bigger. Which
              system is it integrated in? What position does your system take in the bigger one?
              What position do you want it to take? What systems influence your system? What
              systems does your system influence? Which part of your customer's life is affected by
              your system?
            </p>
            <p>There are only seven types of system elements:</p>
            <ul>
              <li>input</li>
              <li>output</li>
              <li>processing</li>
              <li>control</li>
              <li>feedback</li>
              <li>environment</li>
              <li>boundaries &amp; interfaces.</li>
            </ul>
            <p>
              Look at the bigger system for which your system is only a part. What kind of element
              is your system in the bigger system? What task does your system have? Why can't it be
              thrown away?
            </p>
            <p>
              All problems are always solved at a higher level than they exist. If you can't see the
              bigger system, you can't see the problem's reasons.
            </p>
            <QuizCard quiz={HIERARCHY_QUIZ} />
          </section>

          <section className="course-chapter" id="energy">
            <span className="course-kicker">Chapter 6</span>
            <h2>СONVERSATION OF ENERGY</h2>
            <p>
              According to the laws of physics, energy can neither be created nor destroyed - only
              converted from one form of energy to another. So if you want to make a new connection
              inside an existing system, you will need to convert one connection into a new one. It
              means you should destroy one relationship and replace it with a new one.
            </p>
            <p>
              What relations do you want to destroy and replace? It's simple when we speak about
              manufactured components. But when we talk about social media, we need to manage
              relationships between people: you, your audience, and your competitors. Why should
              your audience end one relationship and replace it with another?
            </p>
          </section>

          <section className="course-chapter" id="stability">
            <span className="course-kicker">Chapter 7</span>
            <h2>STEADINESS AND STABILITY</h2>
            <p>
              A system is in a "steady state" if an output signal remains steady under environmental
              change. If a system is in a steady state, then the recently observed behavior of the
              system will continue. A system is said to be stable if its output is under control.
              The output of a stable system is predictable. Otherwise, the system is unstable.
            </p>
            <p>
              Your social media system is unstable if the output change is unpredictable under some
              outside impact. For instance, the competitor starts a new ad campaign, and your sales
              go down for two consecutive months. Or if Instagram changes algorithms, and your
              engagement rate plummets.
            </p>
            <p>
              All businesses on the beginner stage are unstable. It's normal, but you should know
              that you can't fully control the output. So you should not expect a stable output. So
              you can't require stable results from your contractors like a targeting ads manager
              or SMM manager until you move a social media system to a stable stage.
            </p>
          </section>

          <section className="course-chapter" id="capacity">
            <span className="course-kicker">Chapter 8</span>
            <h2>CAPACITY</h2>
            <p>
              You can't pour two liters of water into a one-liter jar. So you need to have enough
              capacity in your social media system to build a large-scale account. This means that
              you need to have enough capacity for all elements and connections between them.
            </p>
            <p>
              Imagine an electrical network. You can't run high voltage current through ordinary
              wires. You need special cables.
            </p>
            <p>
              You can't create a significant social impact based on poor relationships inside the
              team, or based on unprofessional and impersonal participants, or based on a boring
              idea.
            </p>
            <Exercise>
              <p>Set the value from 1 to 10 for your expectation of impact from your social media account.</p>
              <p>
                Then set the value from 1 to 10 for elements inside your system (look at the chapter
                "System connections" where you've written these). Finally, calculate the average
                value for all your elements.
              </p>
              <p>
                And then compare two values: first for your expectation impact and second for your
                system. You need to improve your system if the second is lower.
              </p>
            </Exercise>
          </section>

          <section className="course-chapter" id="conformity">
            <span className="course-kicker">Chapter 9</span>
            <h2>CONFORMITY</h2>
            <p>
              Which is better: iPhone or Samsung phone charger? It's an iPhone charger if you need
              to charge an iPhone. It's a Samsung charger if you need to charge a Samsung phone. And
              it does not matter which one if you just need a charger cord to tie something.
            </p>
            <p>The better answer is the one that matches your needs.</p>
            <p>
              Which is better: to write a post or publish stories? One post per week or five?
              Advertising which goes to a landing page or an Instagram account?
            </p>
            <p>
              Similarly, the better answer is the one that matches your needs. What needs in social
              media do you have? What goals have you set for your social media efforts? What results
              do you expect to receive? Write down one goal for this year using the SMART
              methodology.
            </p>
          </section>

          <section className="course-chapter" id="model">
            <span className="course-kicker">Chapter 10</span>
            <h2>THE SOCIAL MEDIA MARKETING MODEL</h2>
            <p>
              In the beginning, we said that the system consists of three main parts: input, output,
              and processing. The processing elements directly influence the result.
            </p>
            <p>
              The ideal social media marketing recipe looks like this: take the available resources,
              shake it up, and get the desired result. The model of social media marketing looks
              like this:
            </p>
            <figure className="course-model">
              <img
                src="https://static.tildacdn.com/tild3466-6237-4061-b437-613739356338/Group_2.png"
                alt="The social media marketing model"
              />
            </figure>
            <p>
              The processing part looking for a match between product and market to maximize the
              result in order to current resources. So it seems like this:
            </p>
            <figure className="course-model">
              <img
                src="https://static.tildacdn.com/tild3239-3731-4530-a336-633164303763/Group_1.png"
                alt="Product and market matching model"
              />
            </figure>
          </section>
        </div>
      </div>
    </main>
  );
}
