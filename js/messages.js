const DATA_ERROR_SHOW_TIME = 5000;

// показывает сообщение из шаблона (#success или #error)
const showMessage = (templateId, name) => {
  const message = document.querySelector(`#${templateId}`).content.querySelector(`.${name}`).cloneNode(true);

  function onDocumentKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      closeMessage();
    }
  }

  // закрыть по кнопке и по клику вне блока с сообщением
  function onMessageClick(evt) {
    if (!evt.target.closest(`.${name}__inner`) || evt.target.closest(`.${name}__button`)) {
      closeMessage();
    }
  }

  function closeMessage() {
    message.remove();
    document.removeEventListener('keydown', onDocumentKeydown);
  }

  message.addEventListener('click', onMessageClick);
  document.addEventListener('keydown', onDocumentKeydown);
  document.body.appendChild(message);
};

const showSuccessMessage = () => showMessage('success', 'success');
const showErrorMessage = () => showMessage('error', 'error');

// сообщение об ошибке загрузки данных (дизайн придумываем сами, CSS не трогаем)
const showDataError = (text) => {
  const block = document.createElement('div');

  block.textContent = text;
  block.style.position = 'fixed';
  block.style.top = '0';
  block.style.left = '0';
  block.style.right = '0';
  block.style.zIndex = '100';
  block.style.padding = '15px 10px';
  block.style.textAlign = 'center';
  block.style.fontSize = '20px';
  block.style.color = '#ffffff';
  block.style.backgroundColor = '#c0392b';

  document.body.appendChild(block);

  setTimeout(() => {
    block.remove();
  }, DATA_ERROR_SHOW_TIME);
};

export { showSuccessMessage, showErrorMessage, showDataError };
