class Header {
  selectors = {
    root: '[data-js-header]',
    overlay: '[data-js-overlay]',
    burgerButton: '[data-js-burger-button]',
    links: '[data-js-menu-link]',
  }

  stateClasses = {
    isActive: 'is-active',
    isLock: 'is-lock',
  }

  constructor() {
    this.rootElement = document.querySelector(this.selectors.root);
    this.overlayElement = this.rootElement.querySelector(this.selectors.overlay);
    this.burgerButtonElement = this.rootElement.querySelector(this.selectors.burgerButton);
    this.linkElements = this.rootElement.querySelectorAll(this.selectors.links);

    this.bindEvents();
  }

  onBurgerButtonClick = () => {
    this.burgerButtonElement.classList.toggle(this.stateClasses.isActive);
    this.overlayElement.classList.toggle(this.stateClasses.isActive);
    document.documentElement.classList.toggle(this.stateClasses.isLock);
  }

  onLinkClick = () => {
    this.burgerButtonElement.classList.remove(this.stateClasses.isActive);
    this.overlayElement.classList.remove(this.stateClasses.isActive);
    document.documentElement.classList.remove(this.stateClasses.isLock);
  }

  bindEvents() {
    this.burgerButtonElement.addEventListener('click', this.onBurgerButtonClick);

    this.linkElements.forEach(link => {
      link.addEventListener('click', this.onLinkClick);
    })
  }
}

export default Header;