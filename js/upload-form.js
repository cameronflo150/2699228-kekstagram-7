import { initScale, destroyScale } from './scale.js';
import { initEffects, destroyEffects } from './effects.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage, isMessageShown } from './messages.js';
import { isEscapeKey } from './keyboard.js';

const MAX_HASHTAGS = 5;
const MIN_HASHTAG_LENGTH = 2;
const MAX_HASHTAG_LENGTH = 20;
const MAX_COMMENT_LENGTH = 140;
const FILE_TYPES = ['jpg', 'jpeg', 'png', 'gif', 'webp'];
const DEFAULT_PREVIEW = 'img/upload-default-image.jpg';
// решётка + от 1 до 19 букв или цифр
const HASHTAG_PATTERN = new RegExp(
  `^#[a-zа-яё0-9]{${MIN_HASHTAG_LENGTH - 1},${MAX_HASHTAG_LENGTH - 1}}$`,
  'i'
);

const formElement = document.querySelector('.img-upload__form');
const fileInputElement = formElement.querySelector('.img-upload__input');
const overlayElement = formElement.querySelector('.img-upload__overlay');
const cancelButtonElement = formElement.querySelector('.img-upload__cancel');
const hashtagsFieldElement = formElement.querySelector('.text__hashtags');
const commentFieldElement = formElement.querySelector('.text__description');
const submitButtonElement = formElement.querySelector('.img-upload__submit');
const previewImageElement = formElement.querySelector('.img-upload__preview img');
const effectPreviewElements = formElement.querySelectorAll('.effects__preview');

const pristine = new Pristine(formElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error',
});

let previewUrl = null;

// превращает строку в массив хэш-тегов в нижнем регистре
const getHashtags = (value) => value
  .trim()
  .toLowerCase()
  .split(' ')
  .filter((hashtag) => hashtag !== '');

const validateHashtagFormat = (value) => getHashtags(value)
  .every((hashtag) => HASHTAG_PATTERN.test(hashtag));

const validateHashtagsCount = (value) => getHashtags(value).length <= MAX_HASHTAGS;

const validateHashtagsUnique = (value) => {
  const hashtags = getHashtags(value);

  return new Set(hashtags).size === hashtags.length;
};

const validateComment = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(
  hashtagsFieldElement,
  validateHashtagFormat,
  `Хэш-тег начинается с #, содержит только буквы и цифры, длина от ${MIN_HASHTAG_LENGTH} до ${MAX_HASHTAG_LENGTH} символов, теги разделяются пробелами`
);
pristine.addValidator(hashtagsFieldElement, validateHashtagsCount, `Не больше ${MAX_HASHTAGS} хэш-тегов`);
pristine.addValidator(hashtagsFieldElement, validateHashtagsUnique, 'Хэш-теги не должны повторяться');
pristine.addValidator(commentFieldElement, validateComment, `Не больше ${MAX_COMMENT_LENGTH} символов`);

const isImageFile = (file) => {
  const fileName = file.name.toLowerCase();

  return FILE_TYPES.some((type) => fileName.endsWith(`.${type}`));
};

const showPreview = (file) => {
  previewUrl = URL.createObjectURL(file);
  previewImageElement.src = previewUrl;

  effectPreviewElements.forEach((effectPreviewElement) => {
    effectPreviewElement.style.backgroundImage = `url(${previewUrl})`;
  });
};

const resetPreview = () => {
  if (previewUrl !== null) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }

  previewImageElement.src = DEFAULT_PREVIEW;

  effectPreviewElements.forEach((effectPreviewElement) => {
    effectPreviewElement.style.backgroundImage = '';
  });
};

const closeForm = () => {
  overlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.removeEventListener('click', closeForm);
  formElement.removeEventListener('submit', onFormSubmit);

  // reset() возвращает полям значения из разметки, поэтому масштаб и эффекты сбрасываем после него
  formElement.reset();
  pristine.reset();
  destroyScale();
  destroyEffects();
  resetPreview();
};

function onDocumentKeydown(evt) {
  const isTextFieldActive =
    document.activeElement === hashtagsFieldElement || document.activeElement === commentFieldElement;

  if (isEscapeKey(evt) && !isTextFieldActive && !isMessageShown()) {
    evt.preventDefault();
    closeForm();
  }
}

function onFormSubmit(evt) {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButtonElement.disabled = true;

  sendData(new FormData(formElement))
    .then(() => {
      closeForm();
      showSuccessMessage();
    })
    .catch(() => {
      showErrorMessage();
    })
    .finally(() => {
      submitButtonElement.disabled = false;
    });
}

const openForm = () => {
  overlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.addEventListener('click', closeForm);
  formElement.addEventListener('submit', onFormSubmit);

  initScale();
  initEffects();
};

const onFileInputChange = () => {
  const file = fileInputElement.files[0];

  if (!file) {
    return;
  }

  if (!isImageFile(file)) {
    fileInputElement.value = '';
    return;
  }

  showPreview(file);
  openForm();
};

fileInputElement.addEventListener('change', onFileInputChange);
