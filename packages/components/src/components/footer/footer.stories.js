import './footer.css';
import '../icon-button/icon-button.css';
import '../divider/divider.css';
import logo from '../top-navigation/assets/logo.svg';
import facebook from './icons/facebook.svg';
import instagram from './icons/instagram.svg';
import youtube from './icons/youtube.svg';

const SOCIAL = [
  ['Facebook', facebook],
  ['Instagram', instagram],
  ['YouTube', youtube],
];

const COLUMNS = [
  ['About Vodafone', ['About us', 'Executive Leadership', 'Careers']],
  ['Quick Access', ['Mobility Services', 'Business Solutions', 'Digital Store', 'Offers &amp; Benefits']],
  ['Help', ['Services FAQ’s', 'Call us', 'Store Locator']],
  ['V-Hub', []],
  ['Innovation center', []],
];

const LEGAL = ['Contact Us', 'Switch to Business', 'Terms &amp; Conditions', 'Privacy Policy'];

const columnHtml = ([heading, links]) =>
  links.length
    ? `
    <div class="vf-footer__column">
      <h3 class="vf-footer__heading">${heading}</h3>
      <ul class="vf-footer__links">${links.map((link) => `\n        <li><a class="vf-footer__link" href="#">${link}</a></li>`).join('')}
      </ul>
    </div>`
    : `
    <div class="vf-footer__column">
      <a class="vf-footer__heading" href="#">${heading}</a>
    </div>`;

/* Mirrors the Figma "web / footer". */
export default {
  title: 'Components/Navigation/Footer',
  tags: ['autodocs'],
  argTypes: {
    copyright: { control: 'text' },
  },
  args: { copyright: '©  2026 Vodafone Egypt' },
  parameters: {
    liferay: { ignore: ['.vf-footer__social', '.vf-footer__columns'] },
  },
  render: ({ copyright }) => `
<footer class="vf-footer">
  <div class="vf-footer__top">
    <a class="vf-footer__logo" href="#"><img src="${logo}" alt="Vodafone" width="60" height="60" /></a>
    <div class="vf-footer__social">${SOCIAL.map(
      ([label, icon]) => `
      <a class="vf-icon-button vf-icon-button--ghost vf-icon-button--on-dark" href="#" aria-label="${label}"><span class="vf-icon-button__icon" aria-hidden="true" style="--vf-icon-button-icon: url('${icon.replace(/'/g, '%27')}')"></span></a>`
    ).join('')}
    </div>
  </div>
  <nav class="vf-footer__columns" aria-label="Footer">${COLUMNS.map(columnHtml).join('')}
  </nav>
  <div class="vf-divider vf-divider--flush" role="separator"></div>
  <div class="vf-footer__bottom">
    <p class="vf-footer__copyright">${copyright}</p>
    <nav class="vf-footer__legal" aria-label="Legal">${LEGAL.map((link) => `\n      <a class="vf-footer__legal-link" href="#">${link}</a>`).join(
      '\n      <span class="vf-divider vf-divider--vertical" aria-hidden="true"></span>'
    )}
    </nav>
  </div>
</footer>`,
};

export const Default = {};
