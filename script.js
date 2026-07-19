const questionInput = document.getElementById("question-input");
const askButton = document.getElementById("ask-button");
const answerBox = document.getElementById("answer-box");

async function askQuestion() {
  const question = questionInput.value.trim();

  if (!question) {
    return;
  }

  askButton.disabled = true;
  answerBox.innerHTML = '<p class="thinking">Thinking...</p>';

  try {
    const response = await fetch("/api/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question }),
    });

    if (!response.ok) {
      throw new Error("Server error");
    }

    const data = await response.json();
    answerBox.textContent = data.answer;
  } catch (error) {
    console.error("Gabim gjatë kërkesës:", error);
    answerBox.innerHTML =
      '<p class="error">Something went wrong, please try again</p>';
  } finally {
    askButton.disabled = false;
  }
}

askButton.addEventListener("click", askQuestion);

questionInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    askQuestion();
  }
});