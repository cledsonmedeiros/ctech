import { site, products } from '~/config/site'

/** JSON-LD da home: a empresa, o site e os produtos externos que já estão no ar. */
export function useHomeStructuredData() {
  // Dados estruturados: a empresa e os produtos que ela mantém.
  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              '@id': `${site.url}/#organization`,
              name: site.name,
              url: `${site.url}/`,
              logo: `${site.url}/icon-512.png`,
              email: site.email,
              description: site.description,
            },
            {
              '@type': 'WebSite',
              name: site.name,
              url: `${site.url}/`,
              inLanguage: 'pt-BR',
              publisher: { '@id': `${site.url}/#organization` },
            },
            ...products
              .filter((product) => product.external && product.status !== 'soon')
              .map((product) => ({
                '@type': 'WebApplication',
                name: product.name,
                url: product.url,
                description: product.description,
                applicationCategory: product.category,
                operatingSystem: 'Any',
                ...(product.free && {
                  isAccessibleForFree: true,
                  offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
                }),
                publisher: { '@id': `${site.url}/#organization` },
              })),
          ],
        }),
      },
    ],
  })
}
