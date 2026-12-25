const RANDOM_PHOTOS_COUNT = 10;
const RERENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';

const FilterId = {
  DEFAULT: 'filter-default',
  RANDOM: 'filter-random',
  DISCUSSED: 'filter-discussed',
};

const filtersElement = document.querySelector('.img-filters');
const filtersFormElement = filtersElement.querySelector('.img-filters__form');

// 10 случайных не повторяющихся фотографий
const getRandomPhotos = (photos) => photos
  .map((photo) => ({ photo, sortKey: Math.random() }))
  .sort((firstItem, secondItem) => firstItem.sortKey - secondItem.sortKey)
  .map((item) => item.photo)
  .slice(0, RANDOM_PHOTOS_COUNT);

// по убыванию количества комментариев
const getDiscussedPhotos = (photos) => photos
  .slice()
  .sort((firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length);

// устранение дребезга: колбэк сработает через delay после последнего вызова
const debounce = (callback, delay) => {
  let timeoutId;

  return (photos) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(photos), delay);
  };
};

const initFilters = (photos, onFilterChange) => {
  // порядок «обсуждаемых» не меняется, поэтому считаем его один раз
  const discussedPhotos = getDiscussedPhotos(photos);
  const photosGetters = {
    [FilterId.DEFAULT]: () => photos,
    [FilterId.RANDOM]: () => getRandomPhotos(photos),
    [FilterId.DISCUSSED]: () => discussedPhotos,
  };
  const debouncedFilterChange = debounce(onFilterChange, RERENDER_DELAY);

  let activeButtonElement = filtersFormElement.querySelector(`.${ACTIVE_CLASS}`);

  filtersElement.classList.remove('img-filters--inactive');

  filtersFormElement.addEventListener('click', (evt) => {
    const buttonElement = evt.target.closest('.img-filters__button');

    if (buttonElement === null || buttonElement === activeButtonElement) {
      return;
    }

    activeButtonElement.classList.remove(ACTIVE_CLASS);
    buttonElement.classList.add(ACTIVE_CLASS);
    activeButtonElement = buttonElement;

    debouncedFilterChange(photosGetters[buttonElement.id]());
  });
};

export { initFilters };
