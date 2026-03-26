document.addEventListener("DOMContentLoaded", () => {
  const pics = document.getElementById("pics"),
        favorites = document.getElementById("favorites"),
        actions = document.getElementById("actions"),
        counter = document.body.insertBefore(document.createElement("p"), favorites),
        message = document.body.insertBefore(document.createElement("p"), favorites),
        allImages = [...pics.querySelectorAll("img")],
        originalOrder = new Map(allImages.map((img, i) => [img, i]));

  let total = allImages.length, selected = 0;

  allImages.forEach(img => img.title = img.alt);

  const update = () => counter.textContent = `Remaining images: ${total - selected}`;

  const log = text => actions.appendChild(Object.assign(document.createElement("li"), { textContent: text }));

  const move = img => {
    if (img.classList.contains("selected")) return;
    selected++;
    img.classList.add("selected");
    img.style.border = "3px solid green";
    favorites.appendChild(img);
    log(`Moved ${img.src} to favorites`);
    message.textContent = selected === total
      ? "All images have been selected!"
      : `Image ${originalOrder.get(img) + 1} selected as favorite number ${selected}`;
    update();
  };

  const revert = img => {
    img.classList.remove("selected");
    img.style.border = "";
    selected--;
    const i = originalOrder.get(img), children = [...pics.children];
    (i >= children.length ? pics.appendChild(img) : pics.insertBefore(img, children[i]));
    log(`Reverted ${img.src} back to the main list`);
    message.textContent = "Image reverted back to main list";
    update();
  };

  document.body.addEventListener("click", e => {
    if (e.target.tagName !== "IMG") return;
    favorites.contains(e.target) ? revert(e.target) : pics.contains(e.target) && move(e.target);
  });

  update();
});