import type { Core, UID } from '@strapi/strapi';

const SSO_ROLES = 'plugin::strapi-plugin-sso.roles' as UID.Schema;
const SSO_TYPE_AZUREAD = '3';
const SSO_DEFAULT_ROLE = 'strapi-editor';

async function assignSsoDefaultRole(strapi: Core.Strapi) {
  const defaultRole = await strapi.db.query('admin::role').findOne({ where: { code: SSO_DEFAULT_ROLE } });
  const ssoRoles = strapi.db.query(SSO_ROLES);
  const data = { oauth_type: SSO_TYPE_AZUREAD, roles: [defaultRole.id] };

  if (await ssoRoles.findOne({ where: { oauth_type: SSO_TYPE_AZUREAD } })) {
    await ssoRoles.update({ where: { oauth_type: SSO_TYPE_AZUREAD }, data });
  } else {
    await ssoRoles.create({ data });
  }
}

export default {
  /**
   * An asynchronous register function that runs before
   * your application is initialized.
   *
   * This gives you an opportunity to extend code.
   */
  register(/* { strapi }: { strapi: Core.Strapi } */) {},

  /**
   * An asynchronous bootstrap function that runs before
   * your application gets started.
   *
   * This gives you an opportunity to set up your data model,
   * run jobs, or perform some special logic.
   */
  async bootstrap({ strapi }: { strapi: Core.Strapi }) {
    if (strapi.plugin('strapi-plugin-sso')) {
      await assignSsoDefaultRole(strapi);
    }
  },
};
