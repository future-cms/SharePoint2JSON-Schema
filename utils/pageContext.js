'use strict';

const apiConfig = require('../setups/config');

const badRequest = (message) => Object.assign(new Error(message), { status: 400 });

// The SharePoint site and page a request came from, taken from its referer, e.g.
// https://tenant.sharepoint.com/sites/<site>/SitePages/<page>.aspx
exports.getPageContext = (req) => {
  let referer = req.get('referer') ?? '';
  if (referer.includes('SiteAssets/')) {
    referer = referer.replace('SitePages/', '');
  }
  const parts = referer.split('/');
  const site = parts[4];
  const page = parts[6]?.split('.')[0].toLowerCase();
  if (!site || !page) throw badRequest('Referer must be a SharePoint page URL');
  return { site, page };
};

// Folder on the front-end server that files for this site are written to
exports.getSitePath = (site) => {
  const { env, sitePaths } = apiConfig.default();
  const sitePath = env === 'prod' ? sitePaths[site] : sitePaths.dev;
  if (!sitePath) throw badRequest(`No site path configured for '${site}'`);
  return sitePath;
};
