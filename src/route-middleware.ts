// Ajuste l'en-tête de chaque page selon sa langue : Starlight écrit la langue au
// format « fr-BE » dans og:locale, alors que le protocole Open Graph attend
// « fr_BE » (« nl_BE » pour les pages néerlandaises, « de_BE » pour les allemandes, « en_GB » pour les anglaises).
import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const ogLocale = route.lang.startsWith('nl') ? 'nl_BE' : route.lang.startsWith('de') ? 'de_BE' : route.lang.startsWith('en') ? 'en_GB' : 'fr_BE';
  for (const entry of route.head) {
    if (entry.tag === 'meta' && entry.attrs?.property === 'og:locale') {
      entry.attrs.content = ogLocale;
    }
  }
});
