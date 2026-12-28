import './small-news-card.css';
import '../button/button.css';
import defaultImage from './assets/small-news-card.png';

/* Mirrors the Figma "small news card" (type=default): tag slot + footer slot (caption, title, button). */
export default {
  title: 'Components/Cards/Small News Card',
  tags: ['autodocs'],
  argTypes: { image: { control: 'text' } },
  args: {
    image: defaultImage,
    tagLabel: 'Must read',
    caption: 'Video',
    titleStart: 'How to ',
    titleHighlight: 'improve',
    titleEnd: ' billing and invoicing efficiency',
    buttonLabel: 'Read now',
  },
  render: ({ image, tagLabel, caption, titleStart, titleHighlight, titleEnd, buttonLabel }) => `
<article class="vf-small-news-card">
  <div class="vf-small-news-card__media" aria-hidden="true">
    <img class="vf-small-news-card__image" src="${image}" alt="" />
  </div>
  <div class="vf-small-news-card__tag">
    <span class="vf-small-news-card__tag-label">${tagLabel}</span>
  </div>
  <div class="vf-small-news-card__footer">
    <div class="vf-small-news-card__title-group">
      <p class="vf-small-news-card__caption">${caption}</p>
      <h3 class="vf-small-news-card__title">${titleStart}<span class="vf-small-news-card__highlight">${titleHighlight}</span>${titleEnd}</h3>
    </div>
    <button type="button" class="vf-button vf-button--transparent vf-button--lg">${buttonLabel}</button>
  </div>
</article>`,
};

export const Default = {};
