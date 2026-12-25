const picturesContainerElement = document.querySelector('.pictures');
const pictureTemplateElement = document.querySelector('#picture').content.querySelector('.picture');

// удаляет ранее отрисованные миниатюры
const clearThumbnails = () => {
  picturesContainerElement.querySelectorAll('.picture').forEach((pictureElement) => {
    pictureElement.remove();
  });
};

const createThumbnail = (photo, onThumbnailClick) => {
  const pictureElement = pictureTemplateElement.cloneNode(true);
  const imageElement = pictureElement.querySelector('.picture__img');

  imageElement.src = photo.url;
  imageElement.alt = photo.description;
  pictureElement.querySelector('.picture__likes').textContent = photo.likes;
  pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;

  pictureElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    onThumbnailClick(photo);
  });

  return pictureElement;
};

const renderThumbnails = (photos, onThumbnailClick) => {
  clearThumbnails();

  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    fragment.appendChild(createThumbnail(photo, onThumbnailClick));
  });

  picturesContainerElement.appendChild(fragment);
};

export { renderThumbnails };
