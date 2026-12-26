import { SITE_LINKS } from "@/data/site-content";

export function JsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_LINKS.canonicalDomain}/#person`,
        name: "George S. Thomas",
        alternateName: ["THOMU", "thomudidnot"],
        jobTitle: "Managing Director, Nedumpurath Group & Systems Builder",
        url: SITE_LINKS.canonicalDomain,
        email: `mailto:${SITE_LINKS.email}`,
        worksFor: {
          "@id": `${SITE_LINKS.canonicalDomain}/#organization`,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Thodupuzha",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
        sameAs: [
          SITE_LINKS.socials.linkedin,
          SITE_LINKS.socials.instagram,
          SITE_LINKS.socials.youtube,
          SITE_LINKS.socials.facebook,
        ],
      },
      {
        "@type": "Organization",
        "@id": `${SITE_LINKS.canonicalDomain}/#organization`,
        name: "Nedumpurath Group (NKT Group)",
        url: SITE_LINKS.nktGroup.website,
        founder: "N.K. Thomas",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Thodupuzha",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_LINKS.canonicalDomain}/#website`,
        name: "George S. Thomas — THOMU",
        url: SITE_LINKS.canonicalDomain,
        inLanguage: ["en-IN", "ml-IN"],
        publisher: {
          "@id": `${SITE_LINKS.canonicalDomain}/#person`,
        },
      },
      {
        "@type": ["LocalBusiness", "AutomotiveBusiness"],
        "@id": `${SITE_LINKS.canonicalDomain}/#nkt-charge-hub`,
        name: "NKT Charge Hub",
        description:
          "90 kW dual-gun CCS2 DC fast charging station and 3.3 kW 16A AC charging point at Nedumpurath Towers, operated with IonGrid Energy Solutions on OCPP 1.6J/2.0.1 standards.",
        url: SITE_LINKS.chargeHub.website,
        hasMap: SITE_LINKS.chargeHub.googleMaps,
        sameAs: [SITE_LINKS.chargeHub.plugShare, SITE_LINKS.chargeHub.website],
        parentOrganization: {
          "@id": `${SITE_LINKS.canonicalDomain}/#organization`,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Nedumpurath Towers, Idukki Road, Thodupuzha City Centre, opposite Josco Jewellery",
          addressLocality: "Thodupuzha",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${SITE_LINKS.canonicalDomain}/#nedumpurath-towers`,
        name: "Nedumpurath Towers",
        description:
          "Commercial property complex on Idukki Road in Thodupuzha City Centre, housing commercial offices, retail spaces, and NKT Charge Hub.",
        url: SITE_LINKS.nktGroup.website,
        hasMap: SITE_LINKS.nktGroup.googleMaps,
        parentOrganization: {
          "@id": `${SITE_LINKS.canonicalDomain}/#organization`,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Idukki Road, Thodupuzha City Centre, opposite Josco Jewellery",
          addressLocality: "Thodupuzha",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
      },
      {
        "@type": "Store",
        "@id": `${SITE_LINKS.canonicalDomain}/#nkt-vessels-house`,
        name: "NKT Vessels House",
        description:
          "Long-standing retail dealer on Market Road, Thodupuzha specializing in traditional and modern cookware, brass vessels, metalware, and home appliances.",
        url: SITE_LINKS.nktGroup.website,
        parentOrganization: {
          "@id": `${SITE_LINKS.canonicalDomain}/#organization`,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Market Road, Thodupuzha",
          addressLocality: "Thodupuzha",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
