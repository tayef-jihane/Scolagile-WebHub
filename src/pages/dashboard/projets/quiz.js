import { useState } from 'react';
import { getSession } from '../../api/auth';

const QUIZZES = {
  1: {
    title: 'Quiz 1 Javascript',
    subtitle: 'Tester vos Connaissances en javascript',
    questions: [
      {
        q: '1. Dans quel élément on met le code javascript ?',
        options: ['a. <script>', 'b. <js>', 'c. <body>', 'd. <link>'],
        correct: 0,
      },
      {
        q: '2. Quel attribut utiliser pour faire référence à un script javascript externe ?',
        options: ['a. src', 'b. rel', 'c. type', 'd. href'],
        correct: 0,
      },
      {
        q: '3. Comment afficher "hello" sur un message alert ?',
        options: ['a. msg("hello")', 'b. alertbox("hello")', 'c. documentwrite("hello")', 'd. alert("hello")'],
        correct: 3,
      },
      {
        q: '4. Laquelle des syntaxes suivantes est correcte pour une condition en JavaScript ?',
        options: ['a. if i = 5 then', 'b. if (i == 5)', 'c. if i == 5', 'd. if i = 5'],
        correct: 1,
      },
      {
        q: '5. Comment déclarer une variable en JavaScript ?',
        options: ['a. variable x = 5', 'b. v x = 5', 'c. let x = 5', 'd. int x = 5'],
        correct: 2,
      },
    ],
  },
  2: {
    title: 'Quiz 2 PHP',
    subtitle: 'Tester vos Connaissances en PHP',
    questions: [
      {
        q: '1. Que signifie PHP ?',
        options: ['a. Page Helper Process', 'b. Programming Home Pages', 'c. PHP: Hypertext Preprocessor'],
        correct: 2,
      },
      {
        q: "2. Quelle fonction retourne la longueur d'une chaine de texte ?",
        options: ['a. strlen', 'b. strlength', 'c. length', 'd. substr'],
        correct: 0,
      },
      {
        q: '3. Sachant que $num = 6. Quelle est la valeur de : $num += 2 ?',
        options: ['a. 3', 'b. 8', 'c. 10', 'd. 12'],
        correct: 1,
      },
      {
        q: '4. Comment écrire un commentaire sur une seule ligne en PHP ?',
        options: ['a. /* commentaire */', "b. ' commentaire", 'c. // commentaire', 'd. # commentaire'],
        correct: 2,
      },
      {
        q: "5. Quelle superglobale PHP contient les données d'un formulaire envoyé par méthode POST ?",
        options: ['a. $_GET', 'b. $_POST', 'c. $_REQUEST', 'd. $_FORM'],
        correct: 1,
      },
    ],
  },
};

export default function QuizPage({ user }) {
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(null);

  const startQuiz = (num) => {
    setSelected(num);
    setAnswers({});
    setSubmitted(false);
    setScore(null);
  };

  const handleAnswer = (qIdx, optIdx) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const handleSubmit = async () => {
    const quiz = QUIZZES[selected];
    let correct = 0;
    quiz.questions.forEach((q, i) => {
      if (answers[i] === q.correct) correct++;
    });
    const note = Math.round((correct / quiz.questions.length) * 20);
    setScore({ correct, total: quiz.questions.length, note });
    setSubmitted(true);

    // Save to DB
    try {
      await fetch('/api/quiz/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quizNum: selected, note, userId: user?.id }),
      });
    } catch {}

    alert(`Votre note : ${note}/20 (${correct}/${quiz.questions.length} bonnes réponses)`);
  };

  if (!selected) {
    return (
      <div className="page-content">
        <div className="page-title">Quiz <span>Interactif</span></div>
        <div className="page-subtitle">Projet 4 — Testez vos connaissances</div>
        <div className="quiz-selection">
          {[1, 2].map(num => (
            <div key={num} className="quiz-card" onClick={() => startQuiz(num)}>
              <div className="quiz-card-num">N°{num}</div>
              <div className="quiz-card-title">
                {num === 1 ? 'Quiz Javascript' : 'Quiz PHP'}
              </div>
              <div className="quiz-card-sub">
                {QUIZZES[num].questions.length} questions — /20
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const quiz = QUIZZES[selected];

  return (
    <div className="page-content">
      <div style={{ marginBottom: '1rem' }}>
        <button className="btn btn-outline" style={{ fontSize: '0.75rem', padding: '0.4rem 1rem' }} onClick={() => setSelected(null)}>
          ← Retour aux quiz
        </button>
      </div>

      <div className="quiz-container">
        <div className="quiz-header">
          <h1>{quiz.title}</h1>
          <p>{quiz.subtitle}</p>
        </div>

        {quiz.questions.map((q, qIdx) => (
          <div className="quiz-question" key={qIdx}>
            <h3>{q.q}</h3>
            <div className="quiz-options">
              {q.options.map((opt, optIdx) => {
                let cls = 'quiz-option';
                if (submitted) {
                  if (optIdx === q.correct) cls += ' correct';
                  else if (answers[qIdx] === optIdx && optIdx !== q.correct) cls += ' incorrect';
                }
                return (
                  <div key={optIdx} className={cls} onClick={() => handleAnswer(qIdx, optIdx)}>
                    <input
                      type="radio"
                      name={`q${qIdx}`}
                      checked={answers[qIdx] === optIdx}
                      onChange={() => handleAnswer(qIdx, optIdx)}
                      disabled={submitted}
                    />
                    <label>{opt}</label>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {!submitted ? (
          <button className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} onClick={handleSubmit}>
            Submit result
          </button>
        ) : (
          <div className="alert alert-success" style={{ marginTop: '1rem', textAlign: 'center', fontSize: '1.1rem' }}>
            ✓ Note finale : <strong>{score.note}/20</strong> ({score.correct}/{score.total} correctes) — Résultat enregistré en base de données
          </div>
        )}
      </div>
    </div>
  );
}

export async function getServerSideProps({ req }) {
  const session = getSession(req);
  if (!session) return { redirect: { destination: '/', permanent: false } };
  return { props: { user: session } };
}
