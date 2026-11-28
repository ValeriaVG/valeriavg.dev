const SITE_NAME = "ValeriaVG";
const SITE_URL = "https://valeriavg.dev";
const DEFAULT_IMAGE = `${SITE_URL}/valeria.png`;
const AUTHOR_NAME = "Valeria Viana Gusmao";

/**
 * Canonical @id anchors for the site-wide schema.org graph declared in
 * theme/Layout.tsx; other pages reference these to link their entities.
 */
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PERSON_ID = `${SITE_URL}/#person`;

export const Meta = ({
  title,
  description,
  canonical,
  image,
  type = "website",
  publishedTime,
  modifiedTime,
  tags,
}: {
  title: string;
  description?: string;
  canonical?: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
}) => {
  const fullTitle = `${title} - ${SITE_NAME}`;
  const url = canonical || SITE_URL;
  const ogImage = image || DEFAULT_IMAGE;

  return (
    <>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:image" content={ogImage} />

      {/* Article-specific Open Graph */}
      {type === "article" && publishedTime && (
        <meta property="article:published_time" content={publishedTime} />
      )}
      {type === "article" && modifiedTime && (
        <meta property="article:modified_time" content={modifiedTime} />
      )}
      {type === "article" && (
        <meta property="article:author" content={AUTHOR_NAME} />
      )}
      {type === "article" && tags?.map((tag) => (
        <meta property="article:tag" content={tag} />
      ))}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={ogImage} />
    </>
  );
};

export { SITE_URL, AUTHOR_NAME };
