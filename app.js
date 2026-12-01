//////////////////////////////////////
////////// General Elements //////////
//////////////////////////////////////
const overlay = document.querySelector(".addFormOverlay");
const addGameForm = document.querySelector(".addGameForm");

/////////////////////////////////////
////////// Add Game Button //////////
/////////////////////////////////////
const addGameBtn = document.querySelector("nav .right .addGame");

addGameBtn.addEventListener("click", () => {
  toggleAddVisibilty();
});

/////////////////////////////////////
/// Add Game Form // Close Button ///
/////////////////////////////////////
const addGameForm__closeBtn = document.querySelector(
  ".addGameForm .hero .closeBtn",
);

addGameForm__closeBtn.addEventListener("click", () => {
  toggleAddVisibilty();
});

//////////////////////////////////////
//////////// Rating Stars ////////////
//////////////////////////////////////
const stars = document.querySelectorAll(".ratingStars button");
const ratingInput = document.querySelector("#rating");

stars.forEach((button) => {
  button.addEventListener("click", () => {
    const clickedStar = Number(button.dataset.star);
    const rating =
      Number(ratingInput.value) === clickedStar
        ? clickedStar - 0.5
        : clickedStar;

    ratingInput.value = String(rating);

    stars.forEach((star) => {
      const starNumber = Number(star.dataset.star);
      const fill = Math.max(0, Math.min(1, rating - starNumber + 1));
      const nextRating = rating === starNumber ? starNumber - 0.5 : starNumber;

      star.style.setProperty("--fill", `${fill * 100}%`);
    });
  });
});

/////////////////////////////////////
///// Func // Toggle Visibility /////
/////////////////////////////////////
function toggleAddVisibilty() {
  overlay.classList.toggle("hidden");
  addGameForm.classList.toggle("hidden");
}
