const RANDOM_PHOTOS_COUNT = 10;
const RERENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';

const filtersBlock = document.querySelector('.img-filters');
const filtersForm = filtersBlock.querySelector('.img-filters__form');

// 10 случайных не повторяющихся фотографий
const getRandomPhotos = (photos) => {
  const copy = photos.slice();

  // перемешивание Фишера-Йейтса
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }

  return copy.slice(0, RANDOM_PHOTOS_COUNT);
};

// по убыванию количества комментариев
const getDiscussedPhotos = (photos) => photos
  .slice()
  .sort((a, b) => b.comments.length - a.comments.length);

const getFilteredPhotos = (photos, filterId) => {
  if (filterId === 'filter-random') {
    return getRandomPhotos(photos);
  }

  if (filterId === 'filter-discussed') {
    return getDiscussedPhotos(photos);
  }

  return photos;
};

// устранение дребезга: функция сработает через delay после последнего вызова
const debounce = (callback, delay) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  };
};

const initFilters = (photos, onFilterChange) => {
  filtersBlock.classList.remove('img-filters--inactive');

  const debouncedChange = debounce(onFilterChange, RERENDER_DELAY);

  filtersForm.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');

    if (button === null || button.classList.contains(ACTIVE_CLASS)) {
      return;
    }

    filtersForm.querySelector(`.${ACTIVE_CLASS}`).classList.remove(ACTIVE_CLASS);
    button.classList.add(ACTIVE_CLASS);

    debouncedChange(getFilteredPhotos(photos, button.id));
  });
};

export { initFilters };
