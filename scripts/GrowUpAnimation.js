class GrowUpAnimation {
  selectors = {
    root: '[data-js-features]',
    primaryProcent: '[data-js-primary-procent]',
    secondaryProcent: '[data-js-secondary-procent]',
  };

  constructor() {
    this.rootElement = document.querySelector(this.selectors.root);
    if (!this.rootElement) return;
    this.primaryProcentElement = this.rootElement.querySelector(this.selectors.primaryProcent);
    this.secondaryProcentElements = [...this.rootElement.querySelectorAll(this.selectors.secondaryProcent)];

    this.bindEvents();
  }

  animationCounter = element => {
    const target = Number(element.dataset.target);
    let duration = 2000;

    if (target > 2) {
      duration = 2700;
    }

    const startTime = performance.now();

    const updateCounter = currentTime => {
      const progres = Math.min((currentTime - startTime) / duration, 1);

      const easyOut = 1 - Math.pow(1 - progres, 4);

      const currentValue = target * easyOut;

      element.textContent = `${currentValue.toFixed(2)}%`;

      if (progres < 1) {
        requestAnimationFrame(updateCounter);
      }
    };

    requestAnimationFrame(updateCounter);
  };

  observeCounters = () => {
    const allProcent = [this.primaryProcentElement, ...this.secondaryProcentElements];

    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.animationCounter(entry.target);

            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.5,
      },
    );

    allProcent.forEach(counter => {
      observer.observe(counter);
    });
  };

  bindEvents() {
    document.addEventListener('DOMContentLoaded', () => {
      // if (!this.rootElement) return;
      
      this.observeCounters();
    });
  }
}

export default GrowUpAnimation;