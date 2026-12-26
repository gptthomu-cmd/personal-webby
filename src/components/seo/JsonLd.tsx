import { SITE_LINKS } from "@/data/site-content";
import { getSiteUrl } from "@/lib/site-url";

export function JsonLd() {
  const siteUrl = getSiteUrl(SITE_LINKS.canonicalDomain);

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "George S. Thomas",
        alternateName: ["THOMU", "thomudidnot"],
        jobTitle: "Managing Director, Nedumpurath Group & Systems Builder",
        description:
          "Entrepreneur, Managing Director of Nedumpurath Group (NKT Group), AI Orchestrator, Systems Builder, and Digital Creator based in Thodupuzha, Kerala, India.",
        url: siteUrl,
        email: `mailto:${SITE_LINKS.email}`,
        knowsLanguage: ["English", "Malayalam"],
        knowsAbout: [
          "Business Operations",
          "EV Charging Infrastructure",
          "AI Orchestration",
          "Systems Architecture",
          "Self-Hosted Infrastructure",
          "Next.js & Web Engineering",
          "Digital Media & VFX",
          "3D Printing",
        ],
        worksFor: {
          "@id": `${siteUrl}/#organization`,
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
          "https://github.com/gptthomu-cmd",
          "https://x.com/thomudidnot",
        ],
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: "Nedumpurath Group (NKT Group)",
        alternateName: ["NKT Group", "NKT Groups", "Nedumpurath Group"],
        url: SITE_LINKS.nktGroup.website,
        email: `mailto:${SITE_LINKS.email}`,
        founder: "N.K. Thomas",
        areaServed: "Kerala, India",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "business enquiries",
          email: SITE_LINKS.email,
          availableLanguage: ["English", "Malayalam"],
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Thodupuzha",
          addressRegion: "Kerala",
          addressCountry: "IN",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: "George S. Thomas — THOMU",
        url: siteUrl,
        inLanguage: ["en-IN", "ml-IN"],
        publisher: {
          "@id": `${siteUrl}/#person`,
        },
        potentialAction: {
          "@type": "SearchAction",
          target: `${siteUrl}/search?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: "George S. Thomas (THOMU) — Managing Director & Systems Builder",
        mainEntity: {
          "@id": `${siteUrl}/#person`,
        },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", "h2"],
        },
      },
      {
        "@type": ["LocalBusiness", "AutomotiveBusiness"],
        "@id": `${siteUrl}/#nkt-charge-hub`,
        name: "NKT Charge Hub",
        description:
          "90 kW dual-gun CCS2 DC fast charging station and 3.3 kW 16A AC charging point at Nedumpurath Towers, operated with IonGrid Energy Solutions on OCPP 1.6J/2.0.1 standards.",
        url: SITE_LINKS.chargeHub.website,
        hasMap: SITE_LINKS.chargeHub.googleMaps,
        areaServed: "Thodupuzha, Idukki, Kerala, India",
        sameAs: [SITE_LINKS.chargeHub.plugShare, SITE_LINKS.chargeHub.website],
        parentOrganization: {
          "@id": `${siteUrl}/#organization`,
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
        "@id": `${siteUrl}/#nedumpurath-towers`,
        name: "Nedumpurath Towers",
        description:
          "Commercial property complex on Idukki Road in Thodupuzha City Centre, housing commercial offices, retail spaces, and NKT Charge Hub.",
        url: SITE_LINKS.nktGroup.website,
        hasMap: SITE_LINKS.nktGroup.googleMaps,
        areaServed: "Thodupuzha, Idukki, Kerala, India",
        parentOrganization: {
          "@id": `${siteUrl}/#organization`,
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
        "@id": `${siteUrl}/#nkt-vessels-house`,
        name: "NKT Vessels House",
        description:
          "Long-standing retail dealer on Market Road, Thodupuzha specializing in traditional and modern cookware, brass vessels, metalware, and home appliances.",
        url: SITE_LINKS.nktGroup.website,
        parentOrganization: {
          "@id": `${siteUrl}/#organization`,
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
