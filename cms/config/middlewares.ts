import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Middlewares => {
  const storageUrl = env('STORAGE_URL');
  const mediaSources = ["'self'", 'data:', 'blob:', ...(storageUrl ? [storageUrl] : [])];

  return [
    'strapi::logger',
    'strapi::errors',
    {
      name: 'strapi::security',
      config: {
        contentSecurityPolicy: {
          useDefaults: true,
          directives: {
            'img-src': [...mediaSources, 'https://market-assets.strapi.io'],
            'media-src': mediaSources,
          },
        },
      },
    },
    {
      name: 'strapi::cors',
      config: {
        origin: [env('PUBLIC_URL', `http://localhost:${env.int('PORT', 1337)}`)],
      },
    },
    'strapi::query',
    'strapi::body',
    'strapi::session',
    'strapi::favicon',
    'strapi::public',
  ];
};

export default config;
