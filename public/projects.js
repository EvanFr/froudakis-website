const projectGrid = document.querySelector(".projects");
const projectIntros = [...projectGrid.querySelectorAll(".project-intro")];

// Match the collapsed cards using only the overviews, so findings can grow independently.
const introObserver = new ResizeObserver(() => {
  const heights = projectIntros.map(intro => intro.getBoundingClientRect().height);
  projectGrid.style.setProperty("--project-intro-height", Math.max(...heights) + "px");
});

projectIntros.forEach(intro => introObserver.observe(intro));
