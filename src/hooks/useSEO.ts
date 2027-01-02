import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getRouteMetaByPath } from '../constants/routes';

/**
 * useSEO Hook
 * Dynamically synchronizes document head title and meta tags with current route metadata.
 * Ensures consistent tab labeling and metadata across all SPA navigation.
 */
export const useSEO = () => {
  const location = useLocation();

  useEffect(() => {
    const meta = getRouteMetaByPath(location.pathname);

    // Update document title
    document.title = meta.seoTitle;

    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', meta.description);

    // Update Open Graph Title & Description
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.seoTitle);

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.setAttribute('content', meta.description);

    // Update Twitter Title & Description
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', meta.seoTitle);

    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.setAttribute('content', meta.description);
  }, [location.pathname]);
};
