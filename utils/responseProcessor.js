'use strict';

const { decode } = require('html-entities');
const { htmlToSchema } = require('./htmlToSchema');

// Turns keys such as 'images[0].title' into [{ title }]
const jsonImages2Array = ({ searchablePlainTexts, imageSources }) => {
  const images = [];
  for (const [key, value] of Object.entries({ ...searchablePlainTexts, ...imageSources })) {
    const match = key.match(/^images\[(\d+)\]\.(\w+)/);
    if (match) {
      const [, index, prop] = match;
      images[index] ??= {};
      images[index][prop] = value;
    }
  }
  return images;
};

const collapseWhitespace = (text) => text.replace(/\s+/g, ' ').trim();

const image2Slide = (image) => {
  const src = '/assets' + image.url.split('Shared%20Documents')[1];
  const [description, link = ''] = image.description.split('LINK:').map(collapseWhitespace);
  return '<Slide className="Slider-swiper__slide"><div className="Slider-div">'
    + `<div className="imageWrapper"><img className="slide-img" src="${src}"/></div>`
    + '<div className="textWrapper">'
    + `<h2 className="slide-h2"><a className="slide-a" href="${link}">${collapseWhitespace(image.title)}</a></h2>`
    + `<h3 className="slide-h3"><a className="slide-a" href="${link}">${description}</a></h3>`
    + '</div></div></Slide>';
};

const images2Swiper = (images) =>
  `<Swiper className="swiper">${images.map(image2Slide).join('')}</Swiper>`;

const assetPath = (url) => {
  const [folderName, fileName] = url.split('/').slice(-2);
  return `/assets/${folderName.toLowerCase()}/${fileName}`;
};

const fileViewer2Html = (control) => {
  const src = assetPath(control.serverProcessedContent.links.serverRelativeUrl);
  switch (src.split('.').pop()) {
  case 'pdf': return `<PDF file="${src}"></PDF>`;
  case 'mp4': return `<video controls="controls"><source type="video/mp4" src="${src}"></video>`;
  }
};

const gallery2Html = (control) => {
  switch (Number(control.propertieJson.layout)) {
  case 1: return images2Swiper(jsonImages2Array(control.serverProcessedContent)); // Carousel
  case 2: return '<Tiles></Tiles>';
  case 4: return '<Bricks></Bricks>';
  }
};

const webPart2Html = (control) => {
  switch (control.title) {
  case 'File viewer': return fileViewer2Html(control);
  case 'Image': return `<img src="${assetPath(control.serverProcessedContent.imageSources.imageSource)}"/>`;
  case 'Image gallery': return gallery2Html(control);
  }
};

const control2Component = (control) => {
  // Control type 3 is a web part; anything unsupported falls back to its own text
  const html = (Number(control.controlType) === 3 && webPart2Html(control)) || control._text;
  return {
    component: 'div',
    className: 'content-div',
    children: htmlToSchema(decode(html))
  };
};

exports.responseProcessor = ({ manufacturer: { content, meta } }) => ({
  rows: content.sections.map((section, rowId) => ({
    id: rowId,
    columns: section.columns.map((column, columnId) => ({
      id: columnId,
      content: column.controls.map(control2Component)
    }))
  })),
  meta: {
    title: meta.MetaTitle,
    description: meta.MetaDescription,
    image: meta.MetaImage, // @TODO fix spfx extension, didnt include MetaImege
    contentType: meta.metaContentType,
    twitter: meta.MetaTwitter,
    facebookAppId: meta.MetaFacebookAppID,
    noCrawl: meta.metaNoCrawl,
    published: meta.Created,
    updated: meta.Modified,
    category: meta.metaCategory,
    tags: meta.metaTags
  }
});
