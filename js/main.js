import { getData } from './api.js';
import { renderThumbnails } from './thumbnails.js';
import { openBigPicture } from './big-picture.js';
import { initFilters } from './filters.js';
import { showDataError } from './messages.js';
import './upload-form.js';

const DATA_ERROR_TEXT = 'Не удалось загрузить фотографии. Попробуйте обновить страницу';

const renderPhotos = (photos) => {
  renderThumbnails(photos, openBigPicture);
};

getData()
  .then((photos) => {
    renderPhotos(photos);
    initFilters(photos, renderPhotos);
  })
  .catch(() => {
    showDataError(DATA_ERROR_TEXT);
  });
