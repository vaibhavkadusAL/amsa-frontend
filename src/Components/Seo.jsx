import React from 'react';
import { Helmet } from 'react-helmet-async';

const Seo = ({ title, description, keywords, ogImage, url, schema }) => {
  const siteName = "AMSA Overseas";
  const fullTitle = title ? `${title} | ${siteName}` : siteName;
  const defaultDesc = "AMSA Overseas delivers expert Cloud ERP solutions, digital transformation, custom software, and global IT consulting.";
  const metaDesc = description || defaultDesc;
  const metaUrl = url ? `https://amsa-overseas.com${url}` : "https://amsa-overseas.com";
  const image = ogImage || "https://amsa-overseas.com/icon-512.png";

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      {keywords && <meta name="keywords" content={keywords} />}
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content={metaUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content={siteName} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={metaUrl} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={image} />

      {/* Canonical Link */}
      <link rel="canonical" href={metaUrl} />

      {/* Structured Data JSON-LD */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
};

export default Seo;
