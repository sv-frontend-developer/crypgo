class FooterIconAction {
  selectors = {
    root: '[data-js-footer]',
    iconLinks: '[data-js-footer-link]',
    header: '[data-js-header]',
    main: '[data-js-main]',
    overlay: '[data-js-overlay-info]',
    overlayButton: '[data-js-overlay-button]',
  }

  stateClasses = {
    isLock: 'is-lock',
    isBlur: 'is-blur',
    isVisble: 'is-visible',
  }

  constructor() {
    this.rootElement = document.querySelector(this.selectors.root);
    this.iconLinkElements = [...this.rootElement.querySelectorAll(this.selectors.iconLinks)];
    this.headerElement = document.querySelector(this.selectors.header);
    this.mainElement = document.querySelector(this.selectors.main);
    this.overlayElement = document.querySelector(this.selectors.overlay);
    this.overlayButtonElement = document.querySelector(this.selectors.overlayButton);

    this.bindEvents();
  }

  onLinkClick = () => {
    document.documentElement.classList.add(this.stateClasses.isLock);

    const blurElements = [this.headerElement, this.mainElement, this.rootElement];
    blurElements.forEach(element => {
      element.classList.add(this.stateClasses.isBlur);
    });

    this.overlayElement.classList.add(this.stateClasses.isVisble);

    this.overlayButtonElement.addEventListener('click', () => {
      document.documentElement.classList.remove(this.stateClasses.isLock);

      blurElements.forEach(element => {
        element.classList.remove(this.stateClasses.isBlur);
      });

      this.overlayElement.classList.remove(this.stateClasses.isVisble);
    });
  }

  bindEvents() {
    this.iconLinkElements.forEach(link => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        this.onLinkClick();
      });
    })
  }
}

export default FooterIconAction;