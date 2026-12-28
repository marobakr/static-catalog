import '../src/tokens/fonts.css';
import '../src/tokens/tokens.css';
import '../src/styles/base.css';

/** @type { import('@storybook/html-vite').Preview } */
const preview = {
  parameters: {
    options: { storySort: { order: ['Overview', 'Components'] } },
    controls: { expanded: true },
    layout: 'padded',
    backgrounds: {
      options: {
        light: { name: 'Light', value: '#ffffff' },
        dark: { name: 'Dark', value: '#161616' },
        red: { name: 'Brand red', value: '#e60000' },
      },
    },
  },
  initialGlobals: {
    backgrounds: { value: 'dark' },
  },
  decorators: [
    (story) => {
      const root = document.createElement('div');
      root.className = 'vf-root';
      const content = story();
      if (typeof content === 'string') root.innerHTML = content;
      else root.appendChild(content);
      return root;
    },
  ],
};

export default preview;
