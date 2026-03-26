const expected = document.getElementById("expected"),
      actual = document.getElementById("actual"),
      result = document.getElementById("result");

document.getElementById("compare-btn").onclick = () => {
  result.innerHTML = "";

  if (!expected.value.trim() || !actual.value.trim()) {
    result.className = "change";
    return result.innerHTML = "<li>Please enter text in both areas</li>";
  }

  const exp = expected.value.split("\n"),
        act = actual.value.split("\n");

  if (exp.length !== act.length) {
    result.className = "change";
    return result.innerHTML = `<li>Line count differs: Expected (${exp.length}) vs Actual (${act.length})</li>`;
  }

  let diffs = exp.map((line, i) =>
    line !== act[i] ? `<li>Line ${i + 1} differs</li>` : ""
  ).join("");

  if (diffs) {
    result.className = "change";
    result.innerHTML = `<li><strong>Texts are different</strong></li>` + diffs;
  } else {
    result.className = "nochange";
    result.innerHTML = "<li>No differences found</li>";
  }
};

document.getElementById("clear-btn").onclick = () => {
  expected.value = actual.value = "";
  result.innerHTML = "";
  result.className = "";
};