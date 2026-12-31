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
<article class="box-border flex w-full max-w-[394.67px] flex-col gap-3 rounded-[24px] bg-[var(--vf-color-black-alpha-70)] p-4 font-[family-name:var(--vf-font-family)] text-[color:var(--vf-color-text-on-dark)]">${
    a.showImage
      ? `
  <div class="relative aspect-[3/2] overflow-clip rounded-[16px]" aria-hidden="true">
    <img class="absolute inset-0 size-full object-cover" src="${mediaBackground}" alt="" />
    <img class="absolute inset-0 size-full object-cover" src="${mediaLogo}" alt="" />
  </div>`
      : ''
  }
  <div class="flex flex-col gap-4">
    <div class="flex flex-col gap-1">
      <h3 class="m-0 flex flex-col gap-0.5">
        <span class="text-sm font-medium leading-[1.15] text-[color:var(--vf-color-neutral-400)]">${a.companyName}</span>
        <span class="text-2xl font-semibold leading-[1.15] text-[color:var(--vf-color-text-on-dark)]">${a.productName}</span>
      </h3>${
        a.showRating
          ? `
      <div class="flex items-center gap-1 text-base font-normal leading-[1.15]">
        <span class="vf-product-card__star" aria-hidden="true"></span>
        <span>${a.rating}</span>
        <span class="text-[color:var(--vf-color-neutral-400)]">${a.ratingCount}</span>
      </div>`
          : ''
      }
    </div>
    <div class="flex flex-col gap-2">
      <p class="m-0 line-clamp-2 overflow-hidden text-base font-normal leading-[1.15] text-[color:var(--vf-color-neutral-400)]">${a.description}</p>${
        a.showBadges
          ? `
      <div class="flex flex-wrap gap-1">
        <span class="box-border inline-flex h-6 min-w-6 items-center justify-center rounded-[8px] bg-[var(--vf-color-neutral-700)] px-4 text-xs font-medium leading-[1.15] text-[color:var(--vf-color-neutral-400)] whitespace-nowrap">Copilot</span>
        <span class="box-border inline-flex h-6 min-w-6 items-center justify-center rounded-[8px] bg-[var(--vf-color-neutral-700)] px-4 text-xs font-medium leading-[1.15] text-[color:var(--vf-color-neutral-400)] whitespace-nowrap">Data</span>
        <span class="box-border inline-flex h-6 min-w-6 items-center justify-center rounded-[8px] bg-[var(--vf-color-neutral-700)] px-1 text-xs font-medium leading-[1.15] text-[color:var(--vf-color-neutral-400)] whitespace-nowrap">+2</span>
      </div>`
          : ''
      }
    </div>${
      a.showPricing
        ? `
    <div class="flex flex-col gap-0.5 text-sm leading-[1.15] text-[color:var(--vf-color-neutral-400)]">
      <span class="font-medium">${a.priceLabel}</span>
      <div class="flex items-center gap-1">
        <span class="text-xl font-semibold leading-[1.15] text-[color:var(--vf-color-text-on-dark)]">${a.price}</span>
        <span class="font-normal line-through">${a.discountedValue}</span>
      </div>
      <span class="font-normal">${a.pricingNote}</span>
    </div>`
        : ''
    }
  </div>${
    a.showActions
      ? `
  <div class="flex items-start gap-2">
    <button type="button" class="vf-product-card__action vf-product-card__action--favorite inline-flex size-10 shrink-0 items-center justify-center rounded-[12px] border border-[color:var(--vf-button-secondary-dark-border)] bg-transparent p-0 text-[color:var(--vf-color-text-on-dark)] cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]" aria-label="Add to favourites"></button>
    <button type="button" class="vf-product-card__action vf-product-card__action--support inline-flex size-10 shrink-0 items-center justify-center rounded-[12px] border border-[color:var(--vf-button-secondary-dark-border)] bg-transparent p-0 text-[color:var(--vf-color-text-on-dark)] cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]" aria-label="Contact support"></button>
    <button type="button" class="box-border inline-flex h-10 min-w-0 flex-1 items-center justify-center rounded-[12px] border border-[color:var(--vf-button-secondary-dark-border)] bg-[var(--vf-button-secondary-dark-bg)] px-4 font-[family-name:var(--vf-font-family)] text-base font-semibold leading-[1.15] text-[color:var(--vf-color-text-on-dark)] cursor-pointer focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]">${a.buttonLabel}</button>
  </div>`
      : ''
  }
</article>`,
};

export const Default = {};
