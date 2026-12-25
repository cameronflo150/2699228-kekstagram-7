const DEFAULT_EFFECT = 'none';

const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const SLIDER_OPTIONS = {
  range: { min: 0, max: 100 },
  start: 100,
  step: 1,
  connect: 'lower',
};

const effectsListElement = document.querySelector('.img-upload__effects');
const previewImageElement = document.querySelector('.img-upload__preview img');
const sliderContainerElement = document.querySelector('.img-upload__effect-level');
const sliderElement = document.querySelector('.effect-level__slider');
const levelInputElement = document.querySelector('.effect-level__value');

let currentEffect = null;

const setEffect = (name) => {
  if (name === DEFAULT_EFFECT) {
    currentEffect = null;
    previewImageElement.style.filter = '';
    levelInputElement.value = '';
    sliderContainerElement.classList.add('hidden');
    return;
  }

  currentEffect = EFFECTS[name];
  sliderContainerElement.classList.remove('hidden');

  sliderElement.noUiSlider.updateOptions({
    range: { min: currentEffect.min, max: currentEffect.max },
    step: currentEffect.step,
    start: currentEffect.max,
  });
  // уровень эффекта сбрасывается на максимум при каждом переключении
  sliderElement.noUiSlider.set(currentEffect.max);
};

const onSliderUpdate = () => {
  // noUiSlider вызывает update сразу при подписке, когда эффект ещё не выбран
  if (currentEffect === null) {
    return;
  }

  const value = Number(sliderElement.noUiSlider.get());

  levelInputElement.value = value;
  previewImageElement.style.filter = `${currentEffect.filter}(${value}${currentEffect.unit})`;
};

const onEffectsListChange = (evt) => {
  setEffect(evt.target.value);
};

const initEffects = () => {
  noUiSlider.create(sliderElement, SLIDER_OPTIONS);

  sliderElement.noUiSlider.on('update', onSliderUpdate);
  effectsListElement.addEventListener('change', onEffectsListChange);
  setEffect(DEFAULT_EFFECT);
};

const destroyEffects = () => {
  effectsListElement.removeEventListener('change', onEffectsListChange);
  sliderElement.noUiSlider.destroy();
  setEffect(DEFAULT_EFFECT);
};

export { initEffects, destroyEffects };
