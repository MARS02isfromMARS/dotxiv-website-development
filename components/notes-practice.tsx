import katex from 'katex'
import type { StudyExercises, StudyStep } from '@/data/notes-practice'

function Steps({ steps }: { steps: StudyStep[] }) {
  return <ol className="study-steps">{steps.map((step, index) => <li key={`${step.text}-${index}`}><p>{step.text}</p><div className="study-math" dangerouslySetInnerHTML={{ __html: katex.renderToString(step.latex, { displayMode: true, output: 'htmlAndMathml', throwOnError: false }) }} /></li>)}</ol>
}

export function ChapterPrerequisites({ prerequisites }: { prerequisites: string[] }) {
  return <section className="chapter-section study-prerequisites" id="prerequisites"><span className="chapter-kicker">Before you begin</span><h2>Prerequisites</h2><ul>{prerequisites.map((item) => <li key={item}>{item}</li>)}</ul></section>
}

export function ChapterPractice({ study }: { study: StudyExercises }) {
  return <>
    <section className="chapter-section" id="derivation"><div className="chapter-section__head"><span className="chapter-kicker">From first principles</span><h2>{study.derivation.title}</h2><p>{study.derivation.introduction}</p></div><Steps steps={study.derivation.steps} /><p className="study-limitation"><strong>Model boundary.</strong> {study.derivation.limitation}</p></section>
    <section className="chapter-section" id="worked-examples"><div className="chapter-section__head"><span className="chapter-kicker">Practice the reasoning</span><h2>Worked examples</h2><p>Follow the assumptions, substitutions and checks at each level.</p></div><div className="study-problems">{study.problems.map((problem) => <details className="study-problem" key={problem.title}><summary><span className="chapter-kicker">{problem.level}</span><strong>{problem.title}</strong></summary><p>{problem.question}</p><Steps steps={problem.steps} /><p className="study-limitation"><strong>Result.</strong> {problem.conclusion}</p></details>)}</div></section>
  </>
}
