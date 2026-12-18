'use strict';

(() => {
  document.querySelectorAll('[data-current-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  const slider = document.querySelector('[data-slider]');
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll('[data-slide]'));
  const previousButton = slider.querySelector('[data-slide-prev]');
  const nextButton = slider.querySelector('[data-slide-next]');
  const dotsContainer = slider.querySelector('[data-slide-dots]');
  const toggleButton = slider.querySelector('[data-slide-toggle]');
  const status = slider.querySelector('[data-slide-status]');

  if (slides.length < 2 || !previousButton || !nextButton || !dotsContainer || !toggleButton) {
    if (slides[0]) slides[0].hidden = false;
    return;
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let activeIndex = Math.max(0, slides.findIndex((slide) => slide.classList.contains('is-active')));
  let timerId = null;
  let isPaused = reduceMotion;
  let pointerIsInside = false;
  let focusIsInside = false;

  const dotButtons = slides.map((slide, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'slider-dot';
    button.setAttribute('aria-label', 'Show photograph ' + (index + 1) + ' of ' + slides.length);
    button.addEventListener('click', () => showSlide(index, true));
    dotsContainer.append(button);
    return button;
  });

  function render() {
    slides.forEach((slide, index) => {
      const isActive = index === activeIndex;
      slide.hidden = !isActive;
      slide.classList.toggle('is-active', isActive);
      slide.setAttribute('aria-hidden', String(!isActive));
      dotButtons[index].classList.toggle('is-active', isActive);
      if (isActive) dotButtons[index].setAttribute('aria-current', 'true');
      else dotButtons[index].removeAttribute('aria-current');
    });
    if (status) status.textContent = 'Photograph ' + (activeIndex + 1) + ' of ' + slides.length;
    toggleButton.textContent = isPaused ? 'Play slideshow' : 'Pause slideshow';
    toggleButton.setAttribute('aria-pressed', String(isPaused));
  }

  function stopTimer() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    if (!isPaused && !pointerIsInside && !focusIsInside && !document.hidden) {
      timerId = window.setInterval(() => {
        activeIndex = (activeIndex + 1) % slides.length;
        render();
      }, 5000);
    }
  }

  function showSlide(index, userInitiated = false) {
    activeIndex = (index + slides.length) % slides.length;
    render();
    if (userInitiated) startTimer();
  }

  previousButton.addEventListener('click', () => showSlide(activeIndex - 1, true));
  nextButton.addEventListener('click', () => showSlide(activeIndex + 1, true));
  toggleButton.addEventListener('click', () => {
    isPaused = !isPaused;
    render();
    startTimer();
  });

  slider.addEventListener('mouseenter', () => {
    pointerIsInside = true;
    stopTimer();
  });
  slider.addEventListener('mouseleave', () => {
    pointerIsInside = false;
    startTimer();
  });
  slider.addEventListener('focusin', () => {
    focusIsInside = true;
    stopTimer();
  });
  slider.addEventListener('focusout', (event) => {
    if (!slider.contains(event.relatedTarget)) {
      focusIsInside = false;
      startTimer();
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopTimer();
    else startTimer();
  });

  render();
  startTimer();
})();