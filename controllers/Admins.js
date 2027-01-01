'use strict';

const adminsService = require('../service/AdminsService');
const uploadService = require('../service/UploadService');
const { getPageContext } = require('../utils/pageContext');

exports.addInventory = async (req, res) => {
  await adminsService.addInventory(req.body, getPageContext(req));
  res.type('json').end();
};

exports.uploadFile = async (req, res) => {
  const uploadedFile = req.files?.find((file) => file.fieldname === 'uploadedFile');
  if (!uploadedFile) {
    throw Object.assign(new Error('uploadedFile is required'), { status: 400 });
  }
  await uploadService.uploadFile(uploadedFile, getPageContext(req));
  res.type('json').end();
};
