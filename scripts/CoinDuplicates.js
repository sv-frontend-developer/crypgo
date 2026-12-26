class CoinDuplicates {
  selectors = {
    origonalCoins: '[data-js-crypto-img]',
    origonalNames: '[data-js-crypto-name]',
    copyCoins: '[data-js-portfolio-image]',
    copyNames: '[data-js-portfolio-name-crypto]',
    restCoins: '[data-js-crypto-img-rest]',
    restNames: '[data-js-crypto-name-rest]',
    coinPrices: '[data-js-coin-price]',
  }

  constructor() {
    this.originalCoinElements = [...document.querySelectorAll(this.selectors.origonalCoins)];
    this.origonalNameElements = [...document.querySelectorAll(this.selectors.origonalNames)];
    this.copyCoinElements = [...document.querySelectorAll(this.selectors.copyCoins)];
    this.copyNameElements = [...document.querySelectorAll(this.selectors.copyNames)];

    this.restCoinElements = [...document.querySelectorAll(this.selectors.restCoins)];
    this.restNameElements = [...document.querySelectorAll(this.selectors.restNames)];

    this.coinPriceElements = [...document.querySelectorAll(this.selectors.coinPrices)];

    this.bindEvents();
  }

  checkPresenceImage = () => {
    const plugImage = './icons/plug.svg';
    const plugText = 'Loading';

    this.originalCoinElements.forEach((image, index) => {
      image.src = plugImage;
      const plug = image.cloneNode(true);
      this.copyCoinElements[index].append(plug);      
    });

    this.origonalNameElements.forEach((name, index) => {
      name.textContent = plugText;
      this.copyNameElements[index].textContent = plugText;
    });

    this.restCoinElements.forEach(image => image.src = plugImage);

    this.restNameElements.forEach(name => name.textContent = plugText);

    this.coinPriceElements.forEach(price => price.textContent = '-');
  }

  checkEmptyText = (texts) => {
    return texts.some(text => !text.textContent.trim());
  }

  checkEmptyImages = (images) => {
    return images.some(image => !image.getAttribute('src')?.trim());
  }

  duplicateCoins = () => {
    const originalCoins = this.originalCoinElements;
    const copyCoins = this.copyCoinElements;
    const originalNames = this.origonalNameElements;
    const copyNames = this.copyNameElements;
    const restCoins = this.restCoinElements;
    const restNames = this.restNameElements;
    const prices = this.coinPriceElements;
    

    if (this.checkEmptyImages(originalCoins) || this.checkEmptyText(originalNames) || this.checkEmptyImages(restCoins) || this.checkEmptyText(restNames) || prices.some(price => price.textContent.trim().startsWith('Usd'))) {
      return this.checkPresenceImage();
    } else {
      originalCoins.forEach((original, index) => {
        const image = original.cloneNode(true);
        image.setAttribute('width', '48');
        image.setAttribute('height', '48');
        copyCoins[index].append(image);
      });

      originalNames.forEach((original, index) => {
        const text = original.textContent;
        copyNames[index].textContent = text;
      });
    }    
  }

  bindEvents() {
    document.addEventListener('DOMContentLoaded', () => {
      this.duplicateCoins();
    });
  }
};

export default CoinDuplicates;