class Slider {
  selectors = {
    root: '[data-js-slider]',
  };

  constructor() {
    this.rootElement = document.querySelector(this.selectors.root);

    this.bindEvents();
  }

  wheelScrollSlider = event => {
    if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
      return;
    }

    const maxScroll = this.rootElement.scrollWidth - this.rootElement.clientWidth;
    const currentScroll = this.rootElement.scrollLeft;

    const isAtStart = currentScroll <= 1;
    const isAtEnd = currentScroll >= maxScroll - 1;

    if (event.deltaY > 0 && isAtEnd) {
      return;
    }

    if (event.deltaY < 0 && isAtStart) {
      return;
    }

    event.preventDefault();

    this.rootElement.scrollBy({
      left: event.deltaY,
      behavior: 'auto',
    });
  };

  bindEvents() {
    if (!this.rootElement) return;

    this.rootElement.addEventListener(
      'wheel',
      event => {
        this.wheelScrollSlider(event);
      },
      { passive: false },
    );
  }
}

export default Slider;
