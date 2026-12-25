import { isEscapeKey } from './keyboard.js';

const COMMENTS_STEP = 5;
const AVATAR_SIZE = 35;

const bigPictureElement = document.querySelector('.big-picture');
const imageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const commentsCountElement = bigPictureElement.querySelector('.comments-count');
const commentsListElement = bigPictureElement.querySelector('.social__comments');
const captionElement = bigPictureElement.querySelector('.social__caption');
const commentCountElement = bigPictureElement.querySelector('.social__comment-count');
const shownCountElement = bigPictureElement.querySelector('.social__comment-shown-count');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const closeButtonElement = bigPictureElement.querySelector('.big-picture__cancel');

let currentComments = [];
let shownCount = 0;

const createComment = (comment) => {
  const itemElement = document.createElement('li');
  itemElement.classList.add('social__comment');

  const avatarElement = document.createElement('img');
  avatarElement.classList.add('social__picture');
  avatarElement.src = comment.avatar;
  avatarElement.alt = comment.name;
  avatarElement.width = AVATAR_SIZE;
  avatarElement.height = AVATAR_SIZE;

  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = comment.message;

  itemElement.appendChild(avatarElement);
  itemElement.appendChild(textElement);

  return itemElement;
};

// добавляет в список следующую порцию комментариев
const renderNextComments = () => {
  const fragment = document.createDocumentFragment();
  const end = Math.min(shownCount + COMMENTS_STEP, currentComments.length);

  currentComments.slice(shownCount, end).forEach((comment) => {
    fragment.appendChild(createComment(comment));
  });

  commentsListElement.appendChild(fragment);
  shownCount = end;
  shownCountElement.textContent = shownCount;

  if (shownCount >= currentComments.length) {
    commentsLoaderElement.classList.add('hidden');
  }
};

const closeBigPicture = () => {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
  closeButtonElement.removeEventListener('click', closeBigPicture);
  commentsLoaderElement.removeEventListener('click', renderNextComments);
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
}

const openBigPicture = (photo) => {
  imageElement.src = photo.url;
  imageElement.alt = photo.description;
  likesCountElement.textContent = photo.likes;
  commentsCountElement.textContent = photo.comments.length;
  captionElement.textContent = photo.description;

  currentComments = photo.comments;
  shownCount = 0;
  commentsListElement.replaceChildren();
  commentCountElement.classList.remove('hidden');
  commentsLoaderElement.classList.remove('hidden');
  renderNextComments();

  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
  closeButtonElement.addEventListener('click', closeBigPicture);
  commentsLoaderElement.addEventListener('click', renderNextComments);
};

export { openBigPicture };
