

const reviewForm = document.querySelector("#review-form");
const reviewList = document.querySelector("#review-list");
const starButtons = reviewForm
  ? Array.from(reviewForm.querySelectorAll(".star-rating button"))
  : [];
const storageKey = reviewForm?.dataset.reviewStorage || "page-reviews";
let selectedRating = 0;

function getSavedReviews() {
  try {
    const savedReviews = JSON.parse(localStorage.getItem(storageKey));
    return Array.isArray(savedReviews) ? savedReviews : [];
  } catch (error) {
    console.error("Could not read saved reviews:", error);
    return [];
  }
}

function saveReviews(reviews) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(reviews));
  } catch (error) {
    console.error("Could not save review:", error);
  }
}

function formatStars(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

function formatDate(dateString) {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return "Date unavailable";
  }

  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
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
  rating.textContent = `${formatStars(review.rating)} ${review.rating} / 5`;

  const comment = document.createElement("p");
  comment.textContent = review.comment;

  const date = document.createElement("p");
  date.className = "review-date";
  date.textContent = `Posted ${formatDate(review.date)}`;

  article.append(name, rating, comment, date);
  return article;
}

function showSavedReviews() {
  if (!reviewList) {
    return;
  }

  getSavedReviews()
    .slice()
    .reverse()
    .forEach((review) => {
      reviewList.prepend(createReviewCard(review));
    });
}

if (reviewForm && reviewList) {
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
}

const carouselTrack = document.querySelector(".carousel-track");
const backButton = document.querySelector(".carousel-arrow-back");
const nextButton = document.querySelector(".carousel-arrow-next");

if (carouselTrack && backButton && nextButton) {
  function getGalleryScrollDistance() {
    const firstCard = carouselTrack.querySelector(".gallery-card");
    if (!firstCard) {
      return 0;
    }

    const gap = parseFloat(getComputedStyle(carouselTrack).gap) || 0;
    return firstCard.getBoundingClientRect().width + gap;
  }

  backButton.addEventListener("click", () => {
    carouselTrack.scrollBy({
      left: -getGalleryScrollDistance(),
      behavior: "smooth"
    });
  });

  nextButton.addEventListener("click", () => {
    carouselTrack.scrollBy({
      left: getGalleryScrollDistance(),
      behavior: "smooth"
    });
  });
}
