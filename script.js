const image = document.querySelector(".bottle");
const images = document.querySelector(".images");
const title = document.querySelector(".title");
const stats = document.querySelector(".stats");
const features = document.querySelector(".features");
const reviews = document.querySelector(".reviews");

let currentImage = 1;
let isAnimating = false;

const data = {
  product: "Reusable Bamboo Bottle",
  price: "Rs. 100",
  saler: "EcoSip",
  images: [
    "assests/bottle-1.webp",
    "assests/bottle-2.webp",
    "assests/bottle-3.webp",
  ],
  rating: 4.5,
  totalreviews: 100,
  totalsold: 20000,
  features: [
    "Made from 100% sustainable bamboo and stainless steel to reduce plastic waste.",
    "Highly recyclable and eco-friendly.",
    "Waterproof and easy to clean.",
    "Travel-friendly and completely spill-proof so you can carry it anywhere with confidence.",
    "Sleek, modern design that's built to last and fits perfectly in your bag or car holder.",
    "Double-wall insulation keeps your drinks hot for up to 12 hours and cold for up to 24 hours",
  ],
  reviews: [
    {
      customername: "Sarah",
      profession: "Yoga Instructor",
      review:
        "I absolutely love my EcoSip! It's stylish, eco-friendly, and keeps my tea hot all day. Perfect for my busy lifestyle.",
      rating: 5,
    },
    {
      customername: "Mark",
      profession: "Entrepreneur",
      review:
        "Finally, a bottle that matches my values. EcoSip is sustainable, durable, and I get compliments on it all the time.",
      rating: 5,
    },
    {
      customername: "Priya",
      profession: "College Student",
      review:
        "The insulation is amazing. I filled it with cold water in the morning and it was still icy by evening. Highly recommend!",
      rating: 5,
    },
  ],
};

document.addEventListener("DOMContentLoaded", () => {
  title.innerHTML = data.saler + " - " + data.product;
  stats.innerHTML = `
    <span class="rating"><i class="bi bi-star-fill"></i>${data.rating}</span>
    <span class="reviews">${data.totalreviews} Reviews</span> • 
    <span class="totalsold">${data.totalsold} Sales</span>
  `;
  image.innerHTML = `<img src="${
    data.images[currentImage - 1]
  }" alt="bottle" class="bottle" /> ${
    data.images.length > currentImage
      ? `<img src="${data.images[currentImage]}" alt="bottle-1" class="bottle-1">`
      : `<img src="${
          data.images[currentImage - 1]
        }" alt="bottle-1" class="bottle-1">`
  }`;
  images.innerHTML = data.images
    .map(
      (image, index) => `<button class=${
        index + 1 === currentImage ? "" : "notactive"
      } onClick="ChangeImage(${index + 1})"><img src=${image} alt="bottle"/>
    </button>`
    )
    .join("");

    
  features.innerHTML = data.features
  .map((feature) => `<p><i class="bi bi-feather" aria-hidden="true"></i>${feature}</p>`)
  .join("");

  reviews.innerHTML = data.reviews
    .map((review) => `<div class="review">
      <h4>${review.customername} - ${review.profession}</h4>
      <p>${review.review}</p>
      <span class="rating"><i class="bi bi-star-fill"></i>${review.rating}</span>
    </div>`)
    .join("");
});

function ChangeImage(imageid) {
  if (currentImage === imageid || isAnimating) return;

  isAnimating = true;
  currentImage = imageid;

  image.innerHTML = `<img src="${
    data.images[currentImage - 1]
  }" alt="bottle" class="bottle animate" /> ${
    data.images.length > currentImage
      ? `<img src="${data.images[currentImage]}" alt="bottle-1" class="bottle-1 animate">`
      : `<img src="${data.images[0]}" alt="bottle-1" class="bottle-1 animate">`
  }`;

  images.innerHTML = data.images
    .map(
      (image, index) =>
        `<button class=${
          index + 1 === currentImage ? "" : "notactive"
        } onClick="ChangeImage(${
          index + 1
        })"><img src=${image} alt="bottle"/></button>`
    )
    .join("");

  setTimeout(() => {
    const bottleEl = document.querySelector(".bottle");
    const bottle1El = document.querySelector(".bottle-1");
    if (bottleEl) bottleEl.classList.remove("animate");
    if (bottle1El) bottle1El.classList.remove("animate");
    isAnimating = false;
  }, 1000);
}
