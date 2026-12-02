import { useState, useEffect } from 'react';

export interface LandingCmsData {
  hero?: {
    badge: string;
    headline: string;
    highlightedText: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    heroImageUrl: string;
  };
  features?: {
    id: string;
    title: string;
    description: string;
    icon: string;
  }[];
  steps?: {
    stepNumber: number;
    title: string;
    description: string;
  }[];
  faqs?: {
    id: string;
    question: string;
    answer: string;
  }[];
  contactInfo?: {
    companyName: string;
    vatNumber: string;
    companyNumber: string;
    address: string;
    email: string;
    phone: string;
  };
  socialLinks?: {
    facebook?: string;
    linkedin?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
    tiktok?: string;
    whatsapp?: string;
    threads?: string;
    customLinks?: Array<{
      id: string;
      platform: string;
      label: string;
      url: string;
    }>;
  };
  legalDocs?: {
    termsOfService?: string;
    privacyPolicy?: string;
    cookiePolicy?: string;
  };
}

export function useLandingCms() {
  const [cms, setCms] = useState<LandingCmsData | null>(() => {
    try {
      const cached = localStorage.getItem('veneta_landing_cms_public_v1');
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    let isMounted = true;
    const apiBase = import.meta.env.VITE_API_BASE_URL || (window.location.hostname === 'localhost' ? 'http://localhost:4000/api/v1' : '/api/v1');

    fetch(`${apiBase}/cms`)
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (isMounted && json && json.data) {
          setCms(json.data);
          try {
            localStorage.setItem('veneta_landing_cms_public_v1', JSON.stringify(json.data));
          } catch {
            // ignore
          }
        }
      })
      .catch(() => {
        // use default fallback
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return cms;
}
