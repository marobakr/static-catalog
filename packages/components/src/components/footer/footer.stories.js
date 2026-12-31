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

const LEGAL = [
  ['Contact Us', 'Vf Footer Legal Link'],
  ['Switch to Business', 'Vf Root Footer Legal Link'],
  ['Terms &amp; Conditions', 'Vf Root Footer Legal Link 2'],
  ['Privacy Policy', 'Vf Root Footer Legal Link 3'],
];

const headingClass =
  'm-0 font-[family-name:var(--vf-font-family)] text-[20px] font-semibold leading-[1.15] text-inherit no-underline hover:underline focus-visible:rounded-[4px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';
const linkClass =
  'block text-inherit no-underline hover:underline focus-visible:rounded-[4px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';
const legalClass =
  'whitespace-nowrap font-medium text-inherit underline [text-underline-position:from-font] hover:decoration-2 focus-visible:rounded-[4px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]';

const columnHtml = ([heading, links]) =>
  links.length
    ? `
    <div class="flex flex-col gap-6">
      <h3 class="${headingClass}">${heading}</h3>
      <ul class="m-0 flex list-none flex-col gap-3 p-0">${links.map((link) => `\n        <li><a class="${linkClass}" href="#">${link}</a></li>`).join('')}
      </ul>
    </div>`
    : `
    <div class="flex flex-col gap-6">
      <a class="${headingClass}" href="#">${heading}</a>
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
<footer class="box-border flex w-full flex-col gap-8 bg-[var(--vf-color-surface-elevated-dark)] px-8 py-10 font-[family-name:var(--vf-font-family)] text-base leading-[1.15] text-[color:var(--vf-color-text-on-dark)] max-[640px]:px-4 max-[640px]:py-8 [--vf-divider-color:var(--vf-color-border-subtle-dark)] @container/vf-footer vf-footer">
  <div class="flex items-center justify-between gap-4">
    <a class="block size-[60px] focus-visible:rounded-[4px] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)] vf-footer__logo" href="#"><img class="block size-full" src="${logo}" alt="Vodafone" width="60" height="60" data-lfr-field="Img" /></a>
    <div class="flex items-center gap-1 vf-footer__social">${SOCIAL.map(
      ([label, icon]) => `
      <a class="inline-flex size-10 shrink-0 items-center justify-center rounded-[12px] border border-transparent bg-transparent text-[color:var(--vf-color-text-on-dark)] no-underline hover:bg-[var(--vf-color-white-alpha-8)] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[color:var(--vf-color-focus)]" data-vf-icon-button data-style="ghost" href="#" aria-label="${label}"><span class="vf-icon-button__icon" aria-hidden="true" style="--vf-icon-button-icon: url('${icon.replace(/'/g, '%27')}')"></span></a>`
    ).join('')}
    </div>
  </div>
  <nav class="grid grid-cols-2 items-start gap-x-4 gap-y-8 @min-[720px]/vf-footer:grid-cols-5 @min-[720px]/vf-footer:gap-4 vf-footer__columns" aria-label="Footer">${COLUMNS.map(columnHtml).join('')}
  </nav>
  <div class="flex w-full min-w-6 flex-col justify-center overflow-clip" role="separator"><span class="block h-0 w-full border-t border-[color:var(--vf-color-border-subtle-dark)]" aria-hidden="true"></span></div>
  <div class="flex flex-wrap items-center justify-between gap-4">
    <p class="m-0 whitespace-pre" data-lfr-field="Vf Footer Copyright">${copyright}</p>
    <nav class="flex flex-wrap items-center gap-2 [--vf-divider-color:var(--vf-color-border-strong-dark)]" aria-label="Legal">${LEGAL.map(
      ([link, field], i) =>
        `${i ? `\n      <span class="inline-flex h-[18px] min-h-0 flex-row items-stretch self-center overflow-clip px-1" aria-hidden="true"><span class="block h-full w-0 border-l border-[color:var(--vf-color-border-strong-dark)]"></span></span>` : ''}\n      <a class="${legalClass}" href="#" data-lfr-field="${field}">${link}</a>`
    ).join('')}
    </nav>
  </div>
</footer>`,
};

export const Default = {};
