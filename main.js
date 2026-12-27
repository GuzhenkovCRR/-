let logica = true;
 let nAME = "геймерское кресло";
 let a_name = "геймерские стулья поелзны?";
 let mane_me = "Александр Марксин";
 let number = 11;
 let count = 1;

 console.log(nAME);
 console.log(a_name);
 console.log(mane_me);
 console.log(number);
 console.log(logica);

 function getNextSectionCount(count) {
   console.log(getNextSectionCount(count));
   return count + 1;
 }

const description_1 = document.querySelector('#description_1');
const description_2 = document.querySelector('#description_2');
const description_p = document.querySelector('#p');

console.log(description_1);
console.log(description_2);
console.log(description_p);



 function showAboutDescriptionOne() {
   description_p.textContent = 'Doors — это хоррор игра, на платформе роблокс'
 }

 description_1.addEventListener("click", showAboutDescriptionOne);

  function showAboutDescriptionTwo() {
    description_p.textContent = "";
  }

  description_2.addEventListener("click", showAboutDescriptionTwo);

  const feedbackForm = document.querySelector("#feedback-form")
   const ratingInput = document.querySelector("#rating-input");
    const resultRating = document.querySelector("#rating-rating");

  function handleFeedbackSubmit(){
    event.preventDefault();
    const rating = Number(ratingInput.value);
    console.log(rating)
  if (rating >= 4) {
    resultRating.scr ="img/goodpng"
  }}

const galleryImages = ["gallery-1.png","gallery-2.png","gallery-3.png","gallery-4.png"];

const galleryMainImages = document.querySelector("#few_entity_imges_1");
const galleryCurrentImageName = document.querySelector("#gallery_p");
const nextGalleryImageButton = document.querySelector("#next_img");
const previousGalleryImageButton = document.querySelector("#previous_img");
let  currentGalleryIndex = 0;

function showCurrentGalleryImage() {
  galleryMainImages.src = "img/" + galleryImages[currentGalleryIndex];
  galleryCurrentImageName.innerHTML =
    "Текущее изображение: <strong>" +
    galleryImages[currentGalleryIndex] +
    "</strong>";
}

function showNextGalleryImage() {
  currentGalleryIndex++;
  if (currentGalleryIndex >= galleryImages.length) {
    currentGalleryIndex = 0;
  }
  showCurrentGalleryImage();
}
showCurrentGalleryImage();
nextGalleryImageButton.addEventListener("click", showNextGalleryImage);

function showPreviousGalleryImage() {
  currentGalleryIndex--;
  if (currentGalleryIndex < 0) {
    currentGalleryIndex = galleryImages.length -1;
  }
  showCurrentGalleryImage();
}
showCurrentGalleryImage();
previousGalleryImageButton.addEventListener("click", showPreviousGalleryImage);

const comments = [
  {
     author: "Габен",
     text: "Халфлайф 3 выйдет 2031 "
  },
    {
       author: "бесплатные робуксы",
       text: "нажми тут "
    }
];

console.log(comments[0]);
console.log(comments[0].author);
console.log(comments[0].text);

const commentsList = document.querySelector("#comments-list");


function renderComments() {
  commentsList.innerHTML = "";
  for (let i=0; i < comments.length; i++){
    const element = comments[i];

    const card = document.createElement("article");
    const author = document.createElement("h3");
    const text = document.createElement("p");

    author.textContent = element.author
    text.textContent = element.text

    card.append(author);
    card.append(text);

    commentsList.append(card);
  }
}


const userNameInput = document.querySelector("#user-name");
const addCommentButton = document.querySelector("#add-comment-button");
const messageInput_1 = document.querySelector("#user-message");

function addComment() {
  const commentAuthor = userNameInput.value.trim();
  const commentText = messageInput_1.value.trim();
  const newComment = {
    author: commentAuthor,
    text: commentText
  };
  comments.push(newComment);
  renderComments();
}
addCommentButton.addEventListener("click", addComment);