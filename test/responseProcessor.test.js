'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { htmlToSchema } = require('../utils/htmlToSchema');
const { responseProcessor } = require('../utils/responseProcessor');

const convert = (control) => responseProcessor({
  manufacturer: { content: { sections: [{ columns: [{ controls: [control] }] }] }, meta: {} }
}).rows[0].columns[0].content[0].children;

test('converts nested html, mapping p to div', () => {
  assert.deepEqual(htmlToSchema('<p>Hi <em class="a b">x</em></p>'), [{
    component: 'div',
    className: 'content-p',
    children: [
      { component: 'span', className: 'content-span', text: 'Hi ' },
      { component: 'em', className: 'content-em', class: ['a', 'b'], text: 'x' }
    ]
  }]);
});

test('ignores comments', () => {
  assert.deepEqual(htmlToSchema('<!-- c --><br>'), [{ component: 'br', className: 'content-br' }]);
});

test('decodes encoded control text', () => {
  assert.deepEqual(convert({ controlType: 4, _text: '&lt;p&gt;a&lt;/p&gt;' }), [
    { component: 'div', className: 'content-p', text: 'a' }
  ]);
});

test('renders gallery slides as siblings', () => {
  const [swiper] = convert({
    controlType: 3,
    title: 'Image gallery',
    propertieJson: { layout: 1 },
    serverProcessedContent: {
      searchablePlainTexts: {
        'images[0].title': 'A', 'images[0].description': 'a LINK: /a',
        'images[1].title': 'B', 'images[1].description': 'b LINK: /b'
      },
      imageSources: {
        'images[0].url': '/s/Shared%20Documents/a.png',
        'images[1].url': '/s/Shared%20Documents/b.png'
      }
    }
  });
  assert.equal(swiper.component, 'swiper');
  assert.deepEqual(swiper.children.map((child) => child.component), ['slide', 'slide']);
});
