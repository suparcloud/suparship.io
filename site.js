const shot = document.querySelector("#shot");
const dialog = document.querySelector("dialog");
const captions = {
  config: shot.alt,
  values: "Staging values.yaml with replicaCount set to three",
  review:
    "Review the staging plan for the frontend service on the sandbox cluster",
};

function switcher(attribute, select) {
  const buttons = document.querySelectorAll("[data-" + attribute + "]");
  for (const button of buttons) {
    button.onclick = () => {
      for (const other of buttons)
        other.setAttribute("aria-pressed", String(button === other));
      select(button.dataset[attribute]);
    };
  }
}
switcher("shot", (name) => {
  shot.src = "assets/workspace/" + name + ".png";
  shot.alt = captions[name];
  shot.parentElement.href = shot.src;
});
switcher("mode", (name) => {
  for (const panel of ["cluster", "fake"])
    document.getElementById(panel).hidden = panel !== name;
});

function enlarge(event) {
  if (!dialog.showModal) return;
  event.preventDefault();
  const image = dialog.querySelector("img");
  image.src = shot.src;
  image.alt = shot.alt;
  dialog.showModal();
  dialog.scrollTo(0, 0);
}
shot.parentElement.onclick = enlarge;
document.querySelector("#zoom").onclick = enlarge;
dialog.onclick = (event) => {
  if (event.target !== dialog.querySelector("img")) dialog.close();
};

for (const block of document.querySelectorAll("pre")) {
  const button = document.createElement("button");
  const code = block.querySelector("code");
  button.textContent = "Copy";
  button.setAttribute("aria-live", "polite");
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "Copied";
    } catch {
      window.getSelection().selectAllChildren(code);
      button.textContent = "Selected";
    }
    setTimeout(() => {
      button.textContent = "Copy";
    }, 2000);
  };
  block.append(button);
}
