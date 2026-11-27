/**
 * Site identity lives here, in one place.
 *
 * The name, short name, and domain are single values, so changing one is an
 * edit here plus DNS redirects, not a sweep through every template.
 */
export const site = {
  name: 'Senan Shaibani Library',
  shortName: 'Senan Shaibani',
  /** Used where "the Library" reads more naturally than the full name. */
  libraryWord: 'the Library',
  tagline: 'A personal library of Arabic and English books and periodicals on the Arab world',
  location: 'Lincoln, Texas',
  email: 'contact@senanlibrary.org',
  url: 'https://senanlibrary.org',
  /**
   * Cloudflare Web Analytics token. Cookieless, collects no personal data,
   * and needs no consent banner. Leave empty and no script is loaded at all.
   * Obtained from the Cloudflare dashboard after deploying; see the
   * Analytics section of the repository README.
   */
  analyticsToken: '',
} as const;

/** Social profiles, linked in the footer. */
export const social = [
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/senanlibrary/' },
  { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/senanlibrarytx' },
  { label: 'Bluesky', icon: 'bluesky', href: 'https://bsky.app/profile/senanlibrary.org' },
] as const;

/**
 * Subject guides. The slug matches the Markdown file in content/pages, so
 * adding a guide means adding a file and an entry here -- the navigation is
 * never hardcoded into the prose itself, which is what caused the duplicated
 * links inherited from WordPress.
 */
export const guides = [
  {
    slug: 'serials',
    title: 'Serials and periodicals',
    blurb:
      'Journals and other periodicals from the United States, Egypt, Iraq, and Palestine, several of them held nowhere else in the country.',
  },
  {
    slug: 'journalism-in-the-arab-world',
    title: 'Journalism in the Arab world',
    blurb:
      'Books in Arabic on the history of the press, from nineteenth-century Egyptian and Lebanese newspapers to the Nasser era.',
  },
  {
    slug: 'women-in-the-arab-world',
    title: 'Women in the Arab world',
    blurb:
      'Memoirs, literary criticism, and writing on activism and society by and about women across the Arab world.',
  },
] as const;

export const nav = [
  { href: '/catalog/', label: 'Catalog' },
  { href: '/collections/', label: 'Collections' },
  {
    href: '/guides/',
    label: 'Guides',
    // A section of its own rather than a sub-page of Collections: the guides
    // are the most useful thing here, and burying them made the site map
    // read oddly.
    children: guides.map((g) => ({
      href: `/guides/${g.slug}/`,
      label: g.title,
    })),
  },
  { href: '/about/', label: 'About' },
  { href: '/visit/', label: 'Visiting' },
] as const;


/**
 * The three named collections that make up the library.
 *
 * `name` is the display name. `catalogName` is how the Zotero export spells
 * the same collection, and it is the only value used to match catalog
 * records, so the cataloging team's data does not need to change.
 */
export const libraries = [
  {
    slug: 'rifat-al-said',
    name: 'Rifʿat al-Saʿīd Collection',
    catalogName: "Rif'at al-Sa'id Library",
    summary:
      'This collection holds many of the library’s journal runs, including Egyptian titles, as well as books on journalism.',
    cataloged: true,
  },
  {
    slug: 'barbara-harlow',
    name: 'Barbara Harlow Collection',
    catalogName: 'Barbara Harlow Library',
    summary:
      'Many of the books in this collection come from the personal library of the late Barbara Harlow. The collection honors her work on women in the region, postcolonial thought, and human rights activism.',
    cataloged: false,
  },
  {
    slug: 'ismail-archives',
    name: 'Dr. Tariq and Jacqueline Ismail Archives',
    catalogName: 'Dr. Tariq and Jacqueline Ismail Archives',
    summary:
      'Tariq and Jacqueline Ismail worked in Calgary and founded the International Journal of Contemporary Iraqi Studies. Their collection, the largest of the three, includes their personal library and an archive of newspapers, posters, and memorabilia from across the Arab world.',
    cataloged: false,
  },
] as const;
