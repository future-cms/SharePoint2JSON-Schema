'use strict';

const { parseDocument } = require('htmlparser2');

// Attributes that get their own name as value when written without one
const BOOLEAN_ATTRIBUTES = new Set([
  'checked', 'compact', 'declare', 'defer', 'disabled', 'ismap', 'multiple', 'nohref',
  'noresize', 'noshade', 'nowrap', 'readonly', 'selected'
]);

const attributeValue = (name, value) => {
  if (value === '' && BOOLEAN_ATTRIBUTES.has(name)) return name;
  // The front-end expects values containing spaces as arrays
  return value.includes(' ') ? value.split(' ') : value;
};

const nodeToComponent = (node) => {
  if (node.type === 'text') {
    return { component: 'span', className: 'content-span', text: node.data };
  }
  const component = {
    component: node.name === 'p' ? 'div' : node.name,
    className: `content-${node.name}`
  };
  for (const [name, value] of Object.entries(node.attribs)) {
    component[name] = attributeValue(name, value);
  }
  if (node.children.length === 1 && node.children[0].type === 'text') {
    component.text = node.children[0].data;
  } else if (node.children.length > 0) {
    component.children = nodesToComponents(node.children);
  }
  return component;
};

// Comments and doctypes have no component equivalent, so only text and elements are kept
const nodesToComponents = (nodes) => nodes
  .filter((node) => node.type === 'text' || node.attribs)
  .map(nodeToComponent);

exports.htmlToSchema = (html) => nodesToComponents(parseDocument(html, {
  decodeEntities: false,
  lowerCaseAttributeNames: false, // keeps className
  recognizeSelfClosing: true
}).children);
