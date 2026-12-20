const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');

// удаляет ранее отрисованные миниатюры
const clearThumbnails = () => {
  const pictures = picturesContainer.querySelectorAll('.picture');

  for (let i = 0; i < pictures.length; i++) {
    pictures[i].remove();
  }
};

const renderThumbnails = (photos, onThumbnailClick) => {
  clearThumbnails();

  const fragment = document.createDocumentFragment();

  for (let i = 0; i < photos.length; i++) {
    const photo = photos[i];
    const picture = pictureTemplate.cloneNode(true);
    const image = picture.querySelector('.picture__img');

    image.src = photo.url;
    image.alt = photo.description;
    picture.querySelector('.picture__likes').textContent = photo.likes;
    picture.querySelector('.picture__comments').textContent = photo.comments.length;

    picture.addEventListener('click', (evt) => {
      evt.preventDefault();
      onThumbnailClick(photo);
    });

    fragment.appendChild(picture);
  }

  picturesContainer.appendChild(fragment);
};

export { renderThumbnails };
