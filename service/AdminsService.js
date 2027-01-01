'use strict';

const fs = require('node:fs/promises');
const { responseProcessor } = require('../utils/responseProcessor');
const { getSitePath } = require('../utils/pageContext');

const saveFile = async (file, sitePath) => {
  const folder = `${sitePath}assets/${file.homePage.replace('Shared Documents/', '')}/`;
  await fs.mkdir(folder, { recursive: true });
  await fs.writeFile(folder + file.name, Buffer.from(file.content.$content, 'base64'));
  console.log(`${file.name} file saved to public : ${Date()}`);
};

const savePage = async (inventoryItem, sitePath, page) => {
  const schema = responseProcessor(inventoryItem);
  await fs.writeFile(`${sitePath}data/page/${page}.json`, JSON.stringify(schema));
  console.log(`${page} page saved to public : ${Date()}`);
};

/**
 * Saves a file ('File Adapter') or a converted page ('Widget Adapter') to the front-end.
 */
exports.addInventory = async (inventoryItem, { site, page }) => {
  console.log(`${page} item received : ${Date()}`);
  // Keep the last received item for debugging
  await fs.writeFile('about.json', JSON.stringify(inventoryItem));

  const sitePath = getSitePath(site);
  if (inventoryItem.name === 'File Adapter') {
    await saveFile(inventoryItem.manufacturer, sitePath);
  } else if (inventoryItem.name === 'Widget Adapter') {
    await savePage(inventoryItem, sitePath, page);
  }
};
