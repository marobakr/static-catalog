import './support-section.css';
import '../section-intro/section-intro.css';
import '../button/button.css';

export default {
  title: 'Components/Support Section',
  tags: ['autodocs'],
  argTypes: {
    heading: { control: 'text', description: 'Use a line break (Enter) for a second line' },
    subheading: { control: 'text' },
    buttonLabel: { control: 'text' },
  },
  args: {
    heading: 'Need assistance?\nWe’re here.',
    subheading: 'Access added business value through\nVodafone’s partner network.',
    buttonLabel: 'Request a call',
  },
  render: ({ heading, subheading, buttonLabel }) => `
<section class="vf-support-section">
  <div class="vf-support-section__container">
    <div class="vf-section-intro vf-section-intro--full vf-section-intro--on-brand">
      <div class="vf-section-intro__text">
        <h2 class="vf-section-intro__title">${heading.replace(/\n/g, '<br />')}</h2>
        <p class="vf-section-intro__description">${subheading.replace(/\n/g, '<br />')}</p>
      </div>
      <div class="vf-section-intro__actions">
        <button type="button" class="vf-button vf-button--transparent vf-button--lg"><span class="vf-button__icon vf-button__icon--microphone" aria-hidden="true"></span>${buttonLabel}</button>
      </div>
    </div>
  </div>
</section>`,
};

export const Default = {};
