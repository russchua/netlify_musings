const translator = document.querySelector("#translator");
const output = document.querySelector("#translation");

const translations = {
  optimize: "Treat your goal like a build test. Pick one metric, change one variable, and run short cycles until effort stops leaking.",
  trade: "Look for mismatched value. Your edge may be timing, access, packaging, trust, or knowing what a community quietly needs before it says so.",
  carry: "Convert competence into reputation by helping others clear something difficult. Teaching is not charity only; it proves repeatable power.",
  collect: "Inventory matters when the future changes. Build a library of skills, relationships, notes, proof, and small assets before they are obviously valuable.",
  raid: "Hard content rewards role clarity. Define the win condition, assign jobs, communicate cooldowns, and review the wipe without ego."
};

translator.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(translator);
  const instinct = data.get("instinct");
  const goal = String(data.get("goal") || "your next real-world objective").trim();
  const normalizedGoal = goal || "your next real-world objective";

  output.textContent = `${translations[instinct]} Applied to ${normalizedGoal}: choose the smallest repeatable action that creates visible progress this week.`;
  output.classList.add("is-visible");
});
