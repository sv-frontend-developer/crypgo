class AppearanceContent {
  selectors = {
    images: '[data-js-animated-image]',
    options: '[data-js-solution-option]',
    templateImage: '[data-js-template-image]',
    templateItems: '[data-js-template-item]',
    mobileItems: '[data-js-mobile-item]',
    posters: '[data-js-poster]',
  }

  class = {
    isActive: 'is-active',
  }

  constructor() {
    this.imageElements = [...document.querySelectorAll(this.selectors.images)];
    this.optionElements = [...document.querySelectorAll(this.selectors.options)];
    this.templateImageElement = document.querySelector(this.selectors.templateImage);
    this.templateItemsElements = [...document.querySelectorAll(this.selectors.templateItems)];
    this.mobileItemElements = [...document.querySelectorAll(this.selectors.mobileItems)];
    this.posterElements = [...document.querySelectorAll(this.selectors.posters)];

    this.bindEvents();
  }

  playAnimation = (image) => {
    if (!image) return;
    
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entrie => {
        if (entrie.isIntersecting) {
          entrie.target.classList.add(this.class.isActive);         

          observer.unobserve(entrie.target);
        }
      });
    }, {
      threshold: 0.3,
    });

    observer.observe(image);
  }

  bindEvents() {
    document.addEventListener('DOMContentLoaded', () => {
      const images = this.imageElements;
      images.forEach(image => {
        this.playAnimation(image);
      });

      const options = this.optionElements;
      options.forEach(option => {
        this.playAnimation(option);
      });

      const items = this.templateItemsElements;
      items.forEach(item => {
        this.playAnimation(item);
      });

      this.playAnimation(this.templateImageElement);

      const mobileItems = this.mobileItemElements;
      mobileItems.forEach(item => {
        this.playAnimation(item);
      });

      const posters = this.posterElements;
      posters.forEach(poster => {
        this.playAnimation(poster);
      });
    });
  }
};

export default AppearanceContent;