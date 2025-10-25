export const Meta = ({
  title,
  description,
  canonical,
}: {
  title: string;
  description?: string;
  canonical?: string;
}) => {
  return (
    <>
      <title>{title} - ValeriaVG</title>
      {description && <meta name="description" content={description} />}
      {canonical && <link rel="canonical" href={canonical} />}
    </>
  );
};
