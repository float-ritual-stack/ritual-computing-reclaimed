import { useEffect } from 'react';
import { useSiteMetadata } from '../hooks/useSiteMetadata';

const DocumentHead: React.FC = () => {
  const metadata = useSiteMetadata();

  useEffect(() => {
    // Update document title
    document.title = metadata.site.title;

    // Update meta tags
    const updateMeta = (name: string, content: string, property?: boolean) => {
      const attribute = property ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, name);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    // Basic meta tags
    updateMeta('description', metadata.site.description);
    updateMeta('author', metadata.site.author);
    updateMeta('keywords', metadata.site.keywords);

    // Open Graph tags
    updateMeta('og:title', metadata.openGraph.title, true);
    updateMeta('og:description', metadata.openGraph.description, true);
    updateMeta('og:type', metadata.openGraph.type, true);
    updateMeta('og:image', metadata.openGraph.image, true);
    updateMeta('og:url', metadata.openGraph.url, true);
    updateMeta('og:site_name', metadata.openGraph.siteName, true);

    // Twitter tags
    updateMeta('twitter:card', metadata.twitter.card);
    updateMeta('twitter:title', metadata.twitter.title);
    updateMeta('twitter:description', metadata.twitter.description);
    updateMeta('twitter:image', metadata.twitter.image);
    updateMeta('twitter:creator', metadata.twitter.creator);

    // Theme color
    updateMeta('theme-color', metadata.theme.primaryColor);

    // Load FLOAT toolbar if enabled
    if (metadata.analytics.floatToolbar.enabled) {
      const hostname = window.location.hostname;
      if (hostname !== "localhost" && hostname !== "127.0.0.1") {
        const existingScript = document.querySelector('script[src*="float-toolbar"]');
        if (!existingScript) {
          const script = document.createElement("script");
          script.src = metadata.analytics.floatToolbar.script;
          script.defer = true;
          document.head.appendChild(script);
        }
      }
    }
  }, [metadata]);

  return null; // This component doesn't render anything
};

export default DocumentHead;