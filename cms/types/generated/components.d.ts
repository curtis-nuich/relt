import type { Schema, Struct } from '@strapi/strapi';

export interface ElementsCard extends Struct.ComponentSchema {
  collectionName: 'components_elements_cards';
  info: {
    displayName: 'Card';
  };
  attributes: {
    action: Schema.Attribute.Component<'shared.button', false>;
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
    videoUrl: Schema.Attribute.String;
  };
}

export interface ElementsDocument extends Struct.ComponentSchema {
  collectionName: 'components_elements_documents';
  info: {
    description: 'A download (PDF and/or Word) or a web link.';
    displayName: 'Document';
  };
  attributes: {
    description: Schema.Attribute.Text;
    pdf: Schema.Attribute.Media<'files'>;
    tag: Schema.Attribute.String;
    title: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
    word: Schema.Attribute.Media<'files'>;
  };
}

export interface ElementsFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_elements_faq_items';
  info: {
    displayName: 'FAQ Item';
  };
  attributes: {
    answer: Schema.Attribute.RichText & Schema.Attribute.Required;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsListItem extends Struct.ComponentSchema {
  collectionName: 'components_elements_list_items';
  info: {
    displayName: 'List Item';
  };
  attributes: {
    icon: Schema.Attribute.Enumeration<
      [
        'Advocacy',
        'Calendar',
        'Chat',
        'Education',
        'Favourite',
        'Innovation',
        'Internet',
        'Partnership',
        'Share',
        'Time',
        'Training',
        'Users',
      ]
    >;
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsResource extends Struct.ComponentSchema {
  collectionName: 'components_elements_resources';
  info: {
    displayName: 'Resource';
  };
  attributes: {
    level: Schema.Attribute.Enumeration<['A1', 'A2', 'B1', 'B2', 'C1', 'C2']> &
      Schema.Attribute.Required;
    pdf: Schema.Attribute.Media<'files'>;
    skill: Schema.Attribute.Enumeration<
      ['Listening', 'Reading', 'Writing', 'Speaking']
    > &
      Schema.Attribute.Required;
    word: Schema.Attribute.Media<'files'>;
  };
}

export interface ElementsRole extends Struct.ComponentSchema {
  collectionName: 'components_elements_roles';
  info: {
    displayName: 'Role';
  };
  attributes: {
    action: Schema.Attribute.Component<'shared.button', false>;
    body: Schema.Attribute.RichText;
    colour: Schema.Attribute.Enumeration<
      ['orange', 'red', 'light-blue', 'purple', 'blue']
    > &
      Schema.Attribute.DefaultTo<'orange'>;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    listHeading: Schema.Attribute.String;
    listItems: Schema.Attribute.Component<'elements.list-item', true>;
    note: Schema.Attribute.Text;
    tagline: Schema.Attribute.String;
  };
}

export interface ElementsStat extends Struct.ComponentSchema {
  collectionName: 'components_elements_stats';
  info: {
    displayName: 'Stat';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    number: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SectionsCardGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_card_grids';
  info: {
    displayName: 'Card Grid';
  };
  attributes: {
    cards: Schema.Attribute.Component<'elements.card', true>;
    heading: Schema.Attribute.String;
  };
}

export interface SectionsContact extends Struct.ComponentSchema {
  collectionName: 'components_sections_contacts';
  info: {
    description: 'Contact email and social links from Site Settings.';
    displayName: 'Contact';
  };
  attributes: {
    body: Schema.Attribute.Text;
    footnote: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    socialHeading: Schema.Attribute.String;
    subheading: Schema.Attribute.String;
  };
}

export interface SectionsCtaBanner extends Struct.ComponentSchema {
  collectionName: 'components_sections_cta_banners';
  info: {
    displayName: 'CTA Banner';
  };
  attributes: {
    action: Schema.Attribute.Component<'shared.button', false>;
    body: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    note: Schema.Attribute.Text;
    style: Schema.Attribute.Enumeration<['orange', 'light']> &
      Schema.Attribute.DefaultTo<'orange'>;
  };
}

export interface SectionsDocumentList extends Struct.ComponentSchema {
  collectionName: 'components_sections_document_lists';
  info: {
    description: 'Downloads and links, e.g. first lesson documents or codes of conduct.';
    displayName: 'Document List';
  };
  attributes: {
    body: Schema.Attribute.RichText;
    documents: Schema.Attribute.Component<'elements.document', true>;
    footnote: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
  };
}

export interface SectionsDonate extends Struct.ComponentSchema {
  collectionName: 'components_sections_donates';
  info: {
    description: 'Donate button with a note beside it and text below.';
    displayName: 'Donate';
  };
  attributes: {
    action: Schema.Attribute.Component<'shared.button', false> &
      Schema.Attribute.Required;
    body: Schema.Attribute.RichText;
    note: Schema.Attribute.Text;
  };
}

export interface SectionsFaq extends Struct.ComponentSchema {
  collectionName: 'components_sections_faqs';
  info: {
    displayName: 'FAQ';
  };
  attributes: {
    heading: Schema.Attribute.String;
    items: Schema.Attribute.Component<'elements.faq-item', true>;
  };
}

export interface SectionsHero extends Struct.ComponentSchema {
  collectionName: 'components_sections_heroes';
  info: {
    description: 'Page heading, intro and illustration.';
    displayName: 'Hero';
  };
  attributes: {
    body: Schema.Attribute.RichText;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    highlight: Schema.Attribute.String;
    illustration: Schema.Attribute.Media<'images'>;
    style: Schema.Attribute.Enumeration<['home', 'page', 'plain']> &
      Schema.Attribute.DefaultTo<'page'>;
  };
}

export interface SectionsProse extends Struct.ComponentSchema {
  collectionName: 'components_sections_proses';
  info: {
    description: 'Heading and rich text.';
    displayName: 'Prose';
  };
  attributes: {
    body: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
  };
}

export interface SectionsResourceGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_resource_grids';
  info: {
    description: 'Learning resources by level and skill.';
    displayName: 'Resource Grid';
  };
  attributes: {
    body: Schema.Attribute.RichText;
    heading: Schema.Attribute.String;
    resources: Schema.Attribute.Component<'elements.resource', true>;
  };
}

export interface SectionsRoleTiles extends Struct.ComponentSchema {
  collectionName: 'components_sections_role_tiles';
  info: {
    description: 'Ways to get involved, e.g. Student, Tutor, Partner.';
    displayName: 'Role Tiles';
  };
  attributes: {
    heading: Schema.Attribute.String;
    roles: Schema.Attribute.Component<'elements.role', true>;
  };
}

export interface SectionsStats extends Struct.ComponentSchema {
  collectionName: 'components_sections_stats';
  info: {
    displayName: 'Stats';
  };
  attributes: {
    heading: Schema.Attribute.String;
    stats: Schema.Attribute.Component<'elements.stat', true>;
  };
}

export interface SectionsTeamGrid extends Struct.ComponentSchema {
  collectionName: 'components_sections_team_grids';
  info: {
    description: 'Grid of people from the People collection.';
    displayName: 'Team Grid';
  };
  attributes: {
    body: Schema.Attribute.Text;
    footnote: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    people: Schema.Attribute.Relation<'oneToMany', 'api::person.person'>;
  };
}

export interface SectionsTestimonials extends Struct.ComponentSchema {
  collectionName: 'components_sections_testimonials';
  info: {
    description: 'Quotes from the Testimonials collection. Leave empty to show all.';
    displayName: 'Testimonials';
  };
  attributes: {
    action: Schema.Attribute.Component<'shared.button', false>;
    body: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    testimonials: Schema.Attribute.Relation<
      'oneToMany',
      'api::testimonial.testimonial'
    >;
  };
}

export interface SharedButton extends Struct.ComponentSchema {
  collectionName: 'components_shared_buttons';
  info: {
    displayName: 'Button';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_links';
  info: {
    displayName: 'Link';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedNavItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_nav_items';
  info: {
    description: 'Menu link. Add children to make it a dropdown.';
    displayName: 'Nav Item';
  };
  attributes: {
    children: Schema.Attribute.Component<'shared.link', true>;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    url: Schema.Attribute.String;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: 'Search and social sharing metadata.';
    displayName: 'SEO';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text;
    metaTitle: Schema.Attribute.String;
    ogImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    displayName: 'Social Link';
  };
  attributes: {
    platform: Schema.Attribute.Enumeration<
      ['facebook', 'instagram', 'linkedin', 'youtube']
    > &
      Schema.Attribute.DefaultTo<'facebook'>;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'elements.card': ElementsCard;
      'elements.document': ElementsDocument;
      'elements.faq-item': ElementsFaqItem;
      'elements.list-item': ElementsListItem;
      'elements.resource': ElementsResource;
      'elements.role': ElementsRole;
      'elements.stat': ElementsStat;
      'sections.card-grid': SectionsCardGrid;
      'sections.contact': SectionsContact;
      'sections.cta-banner': SectionsCtaBanner;
      'sections.document-list': SectionsDocumentList;
      'sections.donate': SectionsDonate;
      'sections.faq': SectionsFaq;
      'sections.hero': SectionsHero;
      'sections.prose': SectionsProse;
      'sections.resource-grid': SectionsResourceGrid;
      'sections.role-tiles': SectionsRoleTiles;
      'sections.stats': SectionsStats;
      'sections.team-grid': SectionsTeamGrid;
      'sections.testimonials': SectionsTestimonials;
      'shared.button': SharedButton;
      'shared.link': SharedLink;
      'shared.nav-item': SharedNavItem;
      'shared.seo': SharedSeo;
      'shared.social-link': SharedSocialLink;
    }
  }
}
