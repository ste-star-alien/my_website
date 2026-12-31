const el = id => document.getElementById(id);
const letters = Object.keys(questions);
const best = {}; // najbolji rezultat za svako slovo

try { Object.assign(best, JSON.parse(localStorage.getItem("kviz"))); } catch (e) { }

let letter, number, wrong;

function show(section) {
  for (const id of ["start", "play", "end"]) el(id).hidden = id != section;
}

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function showLetters() {
  el("letters").innerHTML = "";
  for (const l of letters) {
    const button = document.createElement("button");
    const score = document.createElement("small");
    button.textContent = l;
    if (l in best) score.textContent = best[l] + "/" + categories.length;
    button.append(score);
    button.onclick = () => startLetter(l);
    el("letters").append(button);
  }
  show("start");
}

function startLetter(l) {
  letter = l;
  number = 0;
  wrong = [];
  show("play");
  showQuestion();
}

function showQuestion() {
  const [text, correct, ...others] = questions[letter][number];
  const [category, icon] = categories[number];

  el("letter").textContent = "Slovo " + letter;
  el("progress").textContent = "Pitanje " + (number + 1) + " od " + categories.length;
  el("category").textContent = category;
  el("icon").className = "fa-solid " + icon;
  el("question").textContent = text;
  el("feedback").textContent = "";
  el("next").hidden = true;
  el("answers").innerHTML = "";

  for (const answer of shuffle([correct, ...others])) {
    const button = document.createElement("button");
    button.className = "btn btn-outline-dark";
    button.textContent = answer;
    button.onclick = () => check(button, correct);
    el("answers").append(button);
  }
  el("question").focus();
}

function check(chosen, correct) {
  for (const button of el("answers").children) {
    button.disabled = true;
    if (button.textContent == correct) button.className = "btn btn-success";
  }
  if (chosen.textContent == correct) {
    el("feedback").textContent = "Tačno!";
  } else {
    chosen.className = "btn btn-danger";
    el("feedback").textContent = "Netačno. Tačan odgovor: " + correct;
    wrong.push(number);
  }
  el("next").hidden = false;
  el("next").focus();
}

function finish() {
  const total = categories.length;
  const score = total - wrong.length;
  best[letter] = Math.max(score, best[letter] || 0);
  try { localStorage.setItem("kviz", JSON.stringify(best)); } catch (e) { }

  el("result").textContent = "Slovo " + letter + ": " + score + " od " + total;
  el("message").textContent = score == total ? "Sve tačno, svaka čast!"
    : score >= total / 2 ? "Odlično ti ide! Evo šta možeš da ponoviš:"
    : "Probaj ponovo, sada znaš tačne odgovore:";
  el("review").innerHTML = "";
  for (const i of wrong) {
    const item = document.createElement("li");
    item.className = "list-group-item";
    item.textContent = questions[letter][i][0] + " " + questions[letter][i][1];
    el("review").append(item);
  }
  show("end");
  el("result").focus();
}

el("next").onclick = () => {
  number++;
  if (number < categories.length) showQuestion();
  else finish();
};
el("again").onclick = () => startLetter(letter);
el("random").onclick = () => {
  // prvo biramo među slovima koja još nisu igrana
  const fresh = letters.filter(l => !(l in best));
  startLetter(shuffle(fresh.length ? fresh : [...letters])[0]);
};
document.querySelectorAll(".to-letters").forEach(b => b.onclick = showLetters);

showLetters();
