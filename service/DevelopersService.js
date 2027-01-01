'use strict';

const exampleItem = {
  releaseDate: '2016-08-29T09:12:33.001Z',
  name: 'Widget Adapter',
  id: 'd290f1ee-6c54-4b01-90e6-d701748f0851',
  manufacturer: {
    phone: '408-867-5309',
    name: 'ACME Corporation',
    homePage: 'https://www.acme-corp.com'
  }
};

/**
 * Searches inventory. Still a stub: always returns example data.
 */
exports.searchInventory = async () => [exampleItem, exampleItem];
