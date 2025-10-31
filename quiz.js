document.addEventListener('DOMContentLoaded', () => {
  const quizContainer = document.getElementById('quiz-container');
  const nextBtn = document.getElementById('next-btn');
  const scoreContainer = document.getElementById('score-container');

  const questions = [
    { question: "Siapa programmer komputer pertama di dunia?", options: ["Ada Lovelace", "Shonia", "Siapa ya?", "Tidak tau"], answer: 0 },
    { question: "Siapa penemu komputer?", options: ["Ada Lovelace", "Isaac Newton", "Charles Babbage", "Nikola Tesla"], answer: 2 },
    { question: "Planet terdekat ke matahari?", options: ["Bumi", "Mars", "Merkurius", "Venus"], answer: 2 },
    { question: "Bahasa pemrograman yang digunakan pada web?", options: ["Python", "JavaScript", "C++", "Ruby"], answer: 1 },
    { question: "Lambang kimia air?", options: ["O2", "H2O", "CO2", "NaCl"], answer: 1 }
  ];

  let currentQuestion = 0;
  let score = 0;

  function loadQuestion(index) {
    scoreContainer.textContent = '';
    nextBtn.disabled = true;
    const q = questions[index];
    quizContainer.innerHTML = `<div class="question">${q.question}</div>`;
    q.options.forEach((opt, i) => {
      const optionHtml = `
      <div class="option">
        <label>
          <input type="radio" name="option" value="${i}" />
          ${opt}
        </label>
      </div>`;
      quizContainer.insertAdjacentHTML('beforeend', optionHtml);
    });

    const radios = document.querySelectorAll('input[name="option"]');
    radios.forEach(radio => {
      radio.addEventListener('change', () => {
        nextBtn.disabled = false;
      });
    });
  }

  function showFeedback(isCorrect) {
    const fb = document.createElement('div');
    fb.className = 'feedback';
    fb.textContent = isCorrect ? 'Jawaban Benar!' : 'Jawaban Salah!';
    quizContainer.appendChild(fb);
  }

  nextBtn.addEventListener('click', () => {
    const selected = document.querySelector('input[name="option"]:checked');
    if (!selected) return; // Safety check
    const answer = parseInt(selected.value);
    const correct = questions[currentQuestion].answer;
    showFeedback(answer === correct);

    if (answer === correct) score++;

    nextBtn.disabled = true;

    currentQuestion++;

    if (currentQuestion < questions.length) {
      setTimeout(() => {
        loadQuestion(currentQuestion);
      }, 1000);
    } else {
      setTimeout(() => {
        quizContainer.innerHTML = '<h2>Kuis selesai!</h2>';
        scoreContainer.textContent = `Skor Anda: ${score} dari ${questions.length} `;
        nextBtn.style.display = 'none';
      }, 1000);
    }
  });

  loadQuestion(currentQuestion);
});