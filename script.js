const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalLink = document.getElementById("modalLink");
const closeBtn = document.querySelector(".close");

document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("click", e => {
    e.preventDefault();
    const project = btn.closest(".project");
    modalTitle.textContent = project.querySelector("h3").textContent;
    modalDescription.textContent = project.querySelector("p").textContent;
    modalLink.href = btn.href;
    modal.style.display = "block";
  });
});

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };