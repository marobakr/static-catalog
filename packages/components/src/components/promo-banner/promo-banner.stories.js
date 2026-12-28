import './promo-banner.css';
import '../section-intro/section-intro.css';
import '../button/button.css';
import background from './assets/background.png';

export default {
  title: 'Components/Promo Banner',
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    caption: { control: 'text' },
    heading: { control: 'text' },
    subheading: { control: 'text' },
    buttonLabel: { control: 'text' },
  },
  args: {
    caption: 'Seasonal offers',
    heading: 'Gift your employees a Samsung Galaxy S26 - save EGP 5,000',
    subheading: 'Save upto EGP 5,000 on bulk purchases of the Samsung Galaxy S26 with Red Business 980',
    buttonLabel: 'Start your gifting journey',
  },
  render: ({ caption, heading, subheading, buttonLabel }) => `
<section class="vf-promo-banner">
  <img class="vf-promo-banner__image" src="${background}" alt="" />
  <div class="vf-promo-banner__column">
    <div class="vf-section-intro vf-section-intro--on-brand">
      <div class="vf-section-intro__text">
        <p class="vf-section-intro__caption">${caption}</p>
        <h2 class="vf-section-intro__title">${heading}</h2>
        <p class="vf-section-intro__description">${subheading}</p>
      </div>
      <div class="vf-section-intro__actions">
        <button type="button" class="vf-button vf-button--primary vf-button--lg">${buttonLabel}</button>
      </div>
    </div>
  </div>
</section>`,
};

export const Default = {};
