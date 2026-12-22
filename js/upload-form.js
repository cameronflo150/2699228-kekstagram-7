import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './messages.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const FILE_TYPES = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
const DEFAULT_PREVIEW = 'img/upload-default-image.jpg';

const form = document.querySelector('.img-upload__form');
const fileInput = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const cancelButton = form.querySelector('.img-upload__cancel');
const hashtagsField = form.querySelector('.text__hashtags');
const commentField = form.querySelector('.text__description');
const submitButton = form.querySelector('.img-upload__submit');
const previewImage = form.querySelector('.img-upload__preview img');
const effectsPreviews = form.querySelectorAll('.effects__preview');

const pristine = new Pristine(form, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error',
});

// превращает строку в массив хэш-тегов в нижнем регистре
const getHashtags = (value) => {
  const parts = value.trim().toLowerCase().split(' ');
  const hashtags = [];

  for (let i = 0; i < parts.length; i++) {
    if (parts[i] !== '') {
      hashtags.push(parts[i]);
    }
  }

  return hashtags;
};

const validateHashtagFormat = (value) => {
  const hashtags = getHashtags(value);

  for (let i = 0; i < hashtags.length; i++) {
    if (!/^#[a-zа-яё0-9]{1,19}$/i.test(hashtags[i])) {
      return false;
    }
  }

  return true;
};

const validateHashtagsCount = (value) => getHashtags(value).length <= MAX_HASHTAGS;

const validateHashtagsUnique = (value) => {
  const hashtags = getHashtags(value);

  for (let i = 0; i < hashtags.length; i++) {
    if (hashtags.indexOf(hashtags[i]) !== i) {
      return false;
    }
  }

  return true;
};

const validateComment = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(
  hashtagsField,
  validateHashtagFormat,
  'Хэш-тег начинается с #, содержит только буквы и цифры, длина от 2 до 20 символов, теги разделяются пробелами'
);
pristine.addValidator(hashtagsField, validateHashtagsCount, `Не больше ${MAX_HASHTAGS} хэш-тегов`);
pristine.addValidator(hashtagsField, validateHashtagsUnique, 'Хэш-теги не должны повторяться');
pristine.addValidator(commentField, validateComment, `Не больше ${MAX_COMMENT_LENGTH} символов`);

const closeForm = () => {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);

  form.reset();
  pristine.reset();
  resetScale();
  resetEffects();

  if (previewImage.src.startsWith('blob:')) {
    URL.revokeObjectURL(previewImage.src);
  }
  previewImage.src = DEFAULT_PREVIEW;

  for (let i = 0; i < effectsPreviews.length; i++) {
    effectsPreviews[i].style.backgroundImage = '';
  }
};

function onDocumentKeydown(evt) {
  const isTextFieldActive =
    document.activeElement === hashtagsField || document.activeElement === commentField;
  const isErrorShown = document.querySelector('.error') !== null;

  if (evt.key === 'Escape' && !isTextFieldActive && !isErrorShown) {
    evt.preventDefault();
    closeForm();
  }
}

const openForm = () => {
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
};

fileInput.addEventListener('change', () => {
  const file = fileInput.files[0];

  if (!file) {
    return;
  }

  const fileName = file.name.toLowerCase();
  const isImage = FILE_TYPES.some((type) => fileName.endsWith(`.${type}`));

  if (!isImage) {
    fileInput.value = '';
    return;
  }

  const imageUrl = URL.createObjectURL(file);

  previewImage.src = imageUrl;

  for (let i = 0; i < effectsPreviews.length; i++) {
    effectsPreviews[i].style.backgroundImage = `url(${imageUrl})`;
  }

  openForm();
});

cancelButton.addEventListener('click', closeForm);

form.addEventListener('submit', (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButton.disabled = true;

  sendData(new FormData(form))
    .then(() => {
      closeForm();
      showSuccessMessage();
    })
    .catch(() => {
      showErrorMessage();
    })
    .finally(() => {
      submitButton.disabled = false;
    });
});
