import { getData } from './api.js';
import { renderThumbnails } from './thumbnails.js';
import { openBigPicture } from './big-picture.js';
import { showDataError } from './messages.js';
import './upload-form.js';

getData()
  .then((photos) => {
    renderThumbnails(photos, openBigPicture);
  })
  .catch(() => {
    showDataError('Не удалось загрузить фотографии. Попробуйте обновить страницу');
  });
