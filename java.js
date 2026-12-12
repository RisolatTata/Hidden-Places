const reviewForm = document.querySelector("#review-form");
const reviewList = document.querySelector("#review-list");
const starButtons = document.querySelectorAll(".star-rating button");
const storageKey = "bornenes-jord-reviews";
let selectedRating = 0;

function getSavedReviews() {
  try {
    return JSON.parse(localStorage.getItem(storageKey)) || [];
  } catch (error) {
    return [];
  }
}

function saveReviews(reviews) {
  localStorage.setItem(storageKey, JSON.stringify(reviews));
}

function formatStars(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(new Date(dateString));
}

function updateStars(rating, preview = false) {
  starButtons.forEach((button) => {
    const buttonRating = Number(button.dataset.rating);
    button.classList.toggle(preview ? "preview" : "selected", buttonRating <= rating);
  });
}

function createReviewCard(review) {
  const article = document.createElement("article");
  article.className = "review-card";

  const name = document.createElement("h3");
  name.textContent = review.name;

  const rating = document.createElement("p");
  rating.className = "review-rating";
  rating.textContent = formatStars(review.rating);

  const comment = document.createElement("p");
  comment.textContent = review.comment;

  const date = document.createElement("p");
  date.className = "review-date";
  date.textContent = `Posted ${formatDate(review.date)}`;

  article.append(name, rating, comment, date);
  return article;
}

function showSavedReviews() {
  getSavedReviews()
    .slice()
    .reverse()
    .forEach((review) => {
      reviewList.prepend(createReviewCard(review));
    });
}

starButtons.forEach((button) => {
  button.addEventListener("mouseenter", () => {
    updateStars(Number(button.dataset.rating), true);
  });

  button.addEventListener("mouseleave", () => {
    starButtons.forEach((star) => star.classList.remove("preview"));
  });

  button.addEventListener("click", () => {
    selectedRating = Number(button.dataset.rating);
    updateStars(selectedRating);
  });

  button.addEventListener("focus", () => {
    updateStars(Number(button.dataset.rating), true);
  });

  button.addEventListener("blur", () => {
    starButtons.forEach((star) => star.classList.remove("preview"));
  });
});

reviewForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (selectedRating === 0) {
    alert("Please choose a star rating.");
    return;
  }

  const name = document.querySelector("#review-name").value.trim();
  const comment = document.querySelector("#review-comment").value.trim();

  if (!name || !comment) {
    return;
  }

  const review = {
    name,
    comment,
    rating: selectedRating,
    date: new Date().toISOString()
  };

  const reviews = getSavedReviews();
  reviews.push(review);
  saveReviews(reviews);

  reviewList.prepend(createReviewCard(review));
  reviewForm.reset();
  selectedRating = 0;
  updateStars(0);
});

showSavedReviews();