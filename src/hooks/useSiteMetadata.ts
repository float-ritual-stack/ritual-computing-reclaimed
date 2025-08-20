import siteMetadata from '../data/site-metadata.json';

export interface SiteMetadata {
  site: {
    title: string;
    description: string;
    author: string;
    keywords: string;
    url: string;
    siteName: string;
  };
  openGraph: {
    title: string;
    description: string;
    type: string;
    image: string;
    url: string;
    siteName: string;
  };
  twitter: {
    card: string;
    title: string;
    description: string;
    image: string;
    creator: string;
  };
  theme: {
    primaryColor: string;
    backgroundColor: string;
    textColor: string;
  };
  navigation: {
    brand: string;
    tagline: string;
  };
  manifest: {
    name: string;
    shortName: string;
    description: string;
    startUrl: string;
    display: string;
    backgroundColor: string;
    themeColor: string;
    icons: Array<{
      src: string;
      sizes: string;
      type: string;
    }>;
  };
  quotes: {
    taglines: string[];
    heroQuote: string;
    callToAction: string;
  };
  analytics: {
    floatToolbar: {
      enabled: boolean;
      script: string;
    };
  };
}

export const useSiteMetadata = (): SiteMetadata => {
  return siteMetadata as SiteMetadata;
};

export default useSiteMetadata;