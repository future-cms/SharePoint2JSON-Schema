'use strict';

const developersService = require('../service/DevelopersService');

exports.searchInventory = async (req, res) => {
  const { searchString, skip, limit } = req.query;
  res.json(await developersService.searchInventory(searchString, skip, limit));
};
