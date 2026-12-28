import './product-card.css';
import mediaBackground from './assets/media-background.png';
import mediaLogo from './assets/media-logo.png';

/*
 * Mirrors the Figma "webPattern / productCard" (Card Variant = standalone product).
 * The Figma slots (product-image, ratingContainerSlot, productAdditionalInfoBadgesSlot, productCardPricingSlot,
 * actionsWrapperSlot) are toggles. The "bundle" and "loading" variants are not built yet.
 */
export default {
  title: 'Components/Cards/Product Card',
  tags: ['autodocs'],
  argTypes: {
    showImage: { name: 'product-image', control: 'boolean' },
    showRating: { name: 'ratingContainerSlot', control: 'boolean' },
    showBadges: { name: 'productAdditionalInfoBadgesSlot', control: 'boolean' },
    showPricing: { name: 'productCardPricingSlot', control: 'boolean' },
    showActions: { name: 'actionsWrapperSlot', control: 'boolean' },
    companyName: { control: 'text' },
    productName: { control: 'text' },
    rating: { control: 'text' },
    ratingCount: { control: 'text' },
    description: { control: 'text' },
    priceLabel: { control: 'text' },
    price: { control: 'text' },
    discountedValue: { control: 'text' },
    pricingNote: { control: 'text' },
    buttonLabel: { control: 'text' },
  },
  args: {
    showImage: true,
    showRating: true,
    showBadges: true,
    showPricing: true,
    showActions: true,
    companyName: 'Vodafone',
    productName: '010 Hotline',
    rating: '4.8',
    ratingCount: '(150+)',
    description: 'Professional business phone line with 010 prefix for your company',
    priceLabel: 'From',
    price: 'EGP 50/month',
    discountedValue: '(EGP 75/month)',
    pricingNote: 'This tool will be $11/ month in USD',
    buttonLabel: 'Know more',
  },
  render: (a) => `
<article class="vf-product-card">${
    a.showImage
      ? `
  <div class="vf-product-card__media" aria-hidden="true">
    <img class="vf-product-card__media-layer" src="${mediaBackground}" alt="" />
    <img class="vf-product-card__media-layer" src="${mediaLogo}" alt="" />
  </div>`
      : ''
  }
  <div class="vf-product-card__information">
    <div class="vf-product-card__name-group">
      <h3 class="vf-product-card__heading">
        <span class="vf-product-card__company">${a.companyName}</span>
        <span class="vf-product-card__title">${a.productName}</span>
      </h3>${
        a.showRating
          ? `
      <div class="vf-product-card__rating">
        <span class="vf-product-card__star" aria-hidden="true"></span>
        <span>${a.rating}</span>
        <span class="vf-product-card__rating-count">${a.ratingCount}</span>
      </div>`
          : ''
      }
    </div>
    <div class="vf-product-card__description-group">
      <p class="vf-product-card__description">${a.description}</p>${
        a.showBadges
          ? `
      <div class="vf-product-card__badges">
        <span class="vf-product-card__badge">Copilot</span>
        <span class="vf-product-card__badge">Data</span>
        <span class="vf-product-card__badge vf-product-card__badge--count">+2</span>
      </div>`
          : ''
      }
    </div>${
      a.showPricing
        ? `
    <div class="vf-product-card__pricing">
      <span class="vf-product-card__pricing-label">${a.priceLabel}</span>
      <div class="vf-product-card__price-row">
        <span class="vf-product-card__price">${a.price}</span>
        <span class="vf-product-card__price-old">${a.discountedValue}</span>
      </div>
      <span class="vf-product-card__pricing-note">${a.pricingNote}</span>
    </div>`
        : ''
    }
  </div>${
    a.showActions
      ? `
  <div class="vf-product-card__actions">
    <button type="button" class="vf-product-card__action vf-product-card__action--favorite" aria-label="Add to favourites"></button>
    <button type="button" class="vf-product-card__action vf-product-card__action--support" aria-label="Contact support"></button>
    <button type="button" class="vf-product-card__cta">${a.buttonLabel}</button>
  </div>`
      : ''
  }
</article>`,
};

export const Default = {};
