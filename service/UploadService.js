'use strict';

const fs = require('node:fs/promises');
const { getSitePath } = require('../utils/pageContext');

/**
 * Saves an uploaded file to the front-end.
 */
exports.uploadFile = async (uploadedFile, { site, page }) => {
  console.log(`${page} file received : ${Date()}`);
  await fs.writeFile(getSitePath(site) + uploadedFile.originalname, uploadedFile.buffer);
  console.log(`${page} file saved to public : ${Date()}`);
};
