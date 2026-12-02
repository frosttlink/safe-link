const analyzeBtn = document.getElementById("analyzeBtn");
const analysisResult = document.getElementById("analysisResult");

analyzeBtn.addEventListener("click", () => {
  analysisResult.hidden = false;
  analysisResult.innerHTML = `
    <h3>Foram identificados 4 sinais de alerta:</h3>
    <ul>
      <li>A mensagem utiliza a ameaça de bloqueio imediato.</li>
      <li>Cria pressão com um prazo de apenas 10 minutos.</li>
      <li>Solicita a confirmação de dados pessoais.</li>
      <li>Apresenta um link que não foi verificado.</li>
    </ul>
    <p><strong>Recomendação:</strong> não clique no link. Acesse o serviço diretamente pelo site ou aplicativo oficial.</p>
  `;
  analyzeBtn.textContent = "Análise concluída";
  analyzeBtn.disabled = true;
});

const quizOptions = document.querySelectorAll(".quiz-option");
const quizFeedback = document.getElementById("quizFeedback");
const resetQuiz = document.getElementById("resetQuiz");

quizOptions.forEach((option) => {
  option.addEventListener("click", () => {
    const correct = option.dataset.correct === "true";

    quizFeedback.textContent = correct
      ? "Correto! Sempre verifique a situação pelos canais oficiais."
      : "Essa não é a opção mais segura. Evite links desconhecidos e nunca compartilhe suas senhas.";

    quizFeedback.style.color = correct ? "#38d9a9" : "#ff8495";
    quizOptions.forEach((button) => { button.disabled = true; });
    resetQuiz.hidden = false;
  });
});

resetQuiz.addEventListener("click", () => {
  quizOptions.forEach((button) => { button.disabled = false; });
  quizFeedback.textContent = "";
  resetQuiz.hidden = true;
});
