const shot = document.querySelector("#shot");
const dialog = document.querySelector("dialog");
const captions = {
  project: shot.alt,
  config: "Configure the Shipnotes frontend with three replicas in staging",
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

const steps = [...document.querySelectorAll("[data-shot]")];
const chapters = document.querySelectorAll("[data-chapter]");
let current = 0;
function selectStep(index) {
  current = (index + steps.length) % steps.length;
  const step = steps[current];
  const { shot: name, group } = step.dataset;
  for (const chapter of chapters)
    chapter.setAttribute(
      "aria-pressed",
      String(chapter.dataset.chapter === group),
    );
  for (const button of steps) {
    button.hidden = button.dataset.group !== group;
    button.setAttribute("aria-pressed", String(button === step));
  }
  const title = step.querySelector("strong").textContent;
  shot.src = "assets/workspace/" + name + ".png";
  shot.alt =
    captions[name] || title + " — " + step.querySelector("small").textContent;
  shot.parentElement.href = shot.src;
  document.querySelector("#caption").textContent =
    (group === "4" ? "Sample draft" : "Local cluster") +
    " · " +
    (current + 1) +
    " / " +
    steps.length;
  if (dialog.open) showImage();
}
steps.forEach((step, index) => (step.onclick = () => selectStep(index)));
switcher("chapter", (group) =>
  selectStep(steps.findIndex((step) => step.dataset.group === group)),
);
selectStep(0);
function showImage() {
  const image = dialog.querySelector("img");
  image.src = shot.src;
  image.alt = shot.alt;
  dialog.querySelector("span").textContent =
    steps[current].querySelector("strong").textContent;
  dialog.querySelector(".pan").scrollTo(0, 0);
}
switcher("mode", (name) => {
  for (const panel of ["cluster", "fake"])
    document.getElementById(panel).hidden = panel !== name;
});

function enlarge(event) {
  if (!dialog.showModal) return;
  event.preventDefault();
  showImage();
  dialog.showModal();
}
shot.parentElement.onclick = enlarge;
document.querySelector("#zoom").onclick = enlarge;
document.querySelector("#previous").onclick = () => selectStep(current - 1);
document.querySelector("#next").onclick = () => selectStep(current + 1);
document.querySelector("#close").onclick = () => dialog.close();
dialog.onclick = (event) => {
  if (event.target === dialog) dialog.close();
};
dialog.onkeydown = (event) => {
  if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
    event.preventDefault();
    selectStep(current + (event.key === "ArrowRight" ? 1 : -1));
  }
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

const film = document.querySelector("#film");
const player = film.querySelector("video");
document.querySelector(".watch").onclick = () => {
  film.showModal();
  player.play().catch(() => {
    /* Native controls remain available. */
  });
};
film.querySelector("button").onclick = () => film.close();
film.onclose = () => player.pause();
