import sharedPlugin from '@dwk/eleventy-shared';
import type UserConfig from '@11ty/eleventy/src/UserConfig';

export default function (eleventyConfig: UserConfig) {
  eleventyConfig.addPlugin(sharedPlugin, {
    url: 'https://thekeithfamily.us',
    language: 'en',
    securityContact: 'mailto:dwk@thekeithfamily.us',
    fourOhFour: { layout: 'layouts/base.njk', title: '404 Not Found' },
    disableConfig: {
      images: true,
      markdown: true,
      contentFilters: true,
      schemaValidation: true,
      bundles: true,
    },
  });

  // Pass through static assets
  eleventyConfig.addPassthroughCopy({ 'src/_css': 'css' });
  eleventyConfig.addPassthroughCopy({ 'src/_js': 'js' });
  eleventyConfig.addPassthroughCopy('src/img');
  eleventyConfig.addPassthroughCopy('src/.well-known');

  return {
    templateFormats: ['njk', 'html', '11ty.js', '11ty.ts'],
    dir: {
      input: 'src',
      output: '_site',
      includes: '_includes',
    },
    markdownTemplateEngine: 'njk',
    htmlTemplateEngine: 'njk',
  };
}
