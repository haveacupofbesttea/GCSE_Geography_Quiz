document.addEventListener("DOMContentLoaded", function () {
  const questions = [
    {
      text: "1. Explain how the sea defences in Hornsea help protect the coastline from erosion.",
      keywords: ["groynes", "trap sediment", "rock armour", "absorb wave energy"],
      maxScore: 4
    },
    {
      text: "2. Explain how different coastal landforms are created by erosion.",
      keywords: ["cave", "arch", "stack", "wave-cut platform", "hydraulic action", "abrasion"],
      maxScore: 6
    },
    {
      text: "3. Explain the benefits of using hard engineering strategies to protect the coastline.",
      keywords: ["sea wall", "groynes", "protect infrastructure", "reduce erosion"],
      maxScore: 4
    }
  ];

  function renderQuiz() {
    const container = document.getElementById("quiz-container");
    questions.forEach((q, index) => {
      const div = document.createElement("div");
      div.innerHTML = `
        <p>${q.text}</p>
        <textarea id="q${index}"></textarea>
      `;
      container.appendChild(div);
    });
  }

  function markAnswer(answer, keywords) {
    let score = 0;
    keywords.forEach(keyword => {
      if (answer.toLowerCase().includes(keyword)) {
        score += 1;
      }
    });
    return score;
  }

  window.submitQuiz = function () {
    let totalScore = 0;
    let maxTotal = 0;
    let feedback = "";

    questions.forEach((q, index) => {
      const answer = document.getElementById(`q${index}`).value;
      const score = markAnswer(answer, q.keywords);
      totalScore += score;
      maxTotal += q.maxScore;
      feedback += `Q${index + 1}: ${score}/${q.maxScore}<br>`;
    });

    document.getElementById("results").innerHTML = `
      <h2>Your Score: ${totalScore}/${maxTotal}</h2>
      ${feedback}
    `;
  };

  renderQuiz();
});
