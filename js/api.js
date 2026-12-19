const SERVER_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

// взять фото с серв
const getData = () => fetch(`${SERVER_URL}/data`)
  .then((response) => {
    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }

    return response.json();
  });

// отправляет формы на серв
const sendData = (body) => fetch(SERVER_URL, {
  method: 'POST',
  body,
})
  .then((response) => {
    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}`);
    }
  });

export { getData, sendData };
