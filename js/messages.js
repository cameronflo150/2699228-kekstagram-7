import { isEscapeKey } from './keyboard.js';

const DATA_ERROR_SHOW_TIME = 5000;
const DATA_ERROR_STYLES = {
  position: 'fixed',
  top: '0',
  left: '0',
  right: '0',
  zIndex: '100',
  padding: '15px 10px',
  textAlign: 'center',
  fontSize: '20px',
  color: '#ffffff',
  backgroundColor: '#c0392b',
};

const successTemplateElement = document.querySelector('#success').content.querySelector('.success');
const errorTemplateElement = document.querySelector('#error').content.querySelector('.error');

let currentMessageElement = null;

const isMessageShown = () => currentMessageElement !== null;

const closeMessage = () => {
  currentMessageElement.remove();
  currentMessageElement = null;
  document.removeEventListener('keydown', onDocumentKeydown);
};

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeMessage();
  }
}

// показывает сообщение из шаблона; className нужен, чтобы найти внутренний блок и кнопку
const showMessage = (templateElement, className) => {
  currentMessageElement = templateElement.cloneNode(true);

  // закрываем по кнопке и по клику вне блока с сообщением
  currentMessageElement.addEventListener('click', (evt) => {
    const isInnerClick = evt.target.closest(`.${className}__inner`) !== null;
    const isButtonClick = evt.target.closest(`.${className}__button`) !== null;

    if (!isInnerClick || isButtonClick) {
      closeMessage();
    }
  });

  document.addEventListener('keydown', onDocumentKeydown);
  document.body.appendChild(currentMessageElement);
};

const showSuccessMessage = () => showMessage(successTemplateElement, 'success');

const showErrorMessage = () => showMessage(errorTemplateElement, 'error');

// сообщение об ошибке загрузки данных (дизайн придуман самостоятельно)
const showDataError = (text) => {
  const blockElement = document.createElement('div');

  blockElement.textContent = text;
  Object.assign(blockElement.style, DATA_ERROR_STYLES);
  document.body.appendChild(blockElement);

  setTimeout(() => {
    blockElement.remove();
  }, DATA_ERROR_SHOW_TIME);
};

export { showSuccessMessage, showErrorMessage, showDataError, isMessageShown };
