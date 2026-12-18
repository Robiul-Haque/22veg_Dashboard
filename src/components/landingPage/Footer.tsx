import React from "react";
import { Link } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { useLandingCms } from "../../hooks/useLandingCms";

// Clean, precise inline SVGs for social brands matching Figma design exactly
const FacebookIcon: React.FC<{ className?: string }> = ({
  className = "w-4 h-4",
}) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
      clipRule="evenodd"
    />
  </svg>
);

const LinkedinIcon: React.FC<{ className?: string }> = ({
  className = "w-4 h-4",
}) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
      clipRule="evenodd"
    />
  </svg>
);

const InstagramIcon: React.FC<{ className?: string }> = ({
  className = "w-4 h-4",
}) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z"
      clipRule="evenodd"
    />
  </svg>
);

const TwitterIcon: React.FC<{ className?: string }> = ({
  className = "w-4 h-4",
}) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const YouTubeIcon: React.FC<{ className?: string }> = ({
  className = "w-4 h-4",
}) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const TikTokIcon: React.FC<{ className?: string }> = ({
  className = "w-4 h-4",
}) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 2.84 3.46 2.62 1.34-.14 2.45-1.15 2.67-2.48.07-.63.06-1.28.06-1.91V.02h.47z" />
  </svg>
);

const WhatsAppIcon: React.FC<{ className?: string }> = ({
  className = "w-4 h-4",
}) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const ThreadsIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12.004 0C5.372 0 0 5.372 0 12c0 6.626 5.372 12 12.004 12 6.626 0 11.996-5.374 11.996-12 0-6.628-5.37-12-11.996-12zm4.723 15.65c-.476 2.016-1.996 3.12-4.14 3.12-2.736 0-4.632-1.956-4.632-4.884 0-3.084 2.124-5.268 5.16-5.268 2.892 0 4.752 1.932 4.752 4.932 0 .588-.06 1.092-.156 1.488h-6.84c.168 1.488 1.152 2.376 2.508 2.376 1.176 0 1.968-.588 2.292-1.512l1.056-.252zm-5.736-2.004h4.116c-.168-1.44-1.032-2.292-2.268-2.292-1.224 0-2.028.84-2.22 2.292z" />
  </svg>
);

const PinterestIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0a12 12 0 0 0-4.37 23.18c-.06-.98-.12-2.48.02-3.55l.89-3.77s-.22-.45-.22-1.12c0-1.05.61-1.84 1.37-1.84.64 0 .96.48.96 1.06 0 .65-.41 1.62-.63 2.52-.18.75.38 1.36 1.12 1.36 1.34 0 2.38-1.41 2.38-3.46 0-1.81-1.3-3.07-3.15-3.07-2.3 0-3.66 1.73-3.66 3.52 0 .69.27 1.44.6 1.84.07.08.08.15.06.24l-.23.94c-.03.14-.12.2-.27.13-1-.47-1.62-1.94-1.62-3.12 0-2.54 1.85-4.88 5.33-4.88 2.8 0 4.97 2 4.97 4.66 0 2.78-1.75 5.02-4.18 5.02-.82 0-1.59-.43-1.85-.93l-.5 1.93c-.18.7-.68 1.57-1.01 2.11A12 12 0 1 0 12 0z" />
  </svg>
);

const DiscordIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

const TelegramIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm5.43 8.16l-1.92 9.06c-.14.65-.53.81-1.07.51l-2.97-2.19-1.43 1.38c-.16.16-.29.29-.6.29l.21-3.04 5.54-5.01c.24-.21-.05-.33-.37-.12l-6.85 4.31-2.95-.92c-.64-.2-.65-.64.13-.95l11.53-4.45c.53-.2 1 .12.86.83z" />
  </svg>
);

const StarIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
  </svg>
);

const GlobeIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
  </svg>
);

// Map custom platform identifier to appropriate icon
const getCustomIcon = (platform: string): React.FC<{ className?: string }> => {
  switch (platform?.toLowerCase()) {
    case 'threads':
      return ThreadsIcon;
    case 'pinterest':
      return PinterestIcon;
    case 'discord':
      return DiscordIcon;
    case 'telegram':
      return TelegramIcon;
    case 'trustpilot':
    case 'google':
      return StarIcon;
    default:
      return GlobeIcon;
  }
};

const menuLinks = [
  { label: "Home", href: "#home" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
];

const legalLinks = [
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Notice", href: "/privacy" },
  { label: "Cookie Policy", href: "/cookies" },
  { label: "FAQs", href: "#faq" },
];

const footerVariants: Variants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

/**
 * Footer Component
 * Brand footer featuring social media links, quick navigation anchors,
 * copyright information, and legal pages.
 */
const Footer: React.FC = () => {
  const cms = useLandingCms();
  const companyName = cms?.contactInfo?.companyName || "22Veg";

  const dynamicSocialLinks = [
    {
      name: "Facebook",
      icon: FacebookIcon,
      href: cms?.socialLinks?.facebook || "https://facebook.com/22veg",
    },
    {
      name: "LinkedIn",
      icon: LinkedinIcon,
      href: cms?.socialLinks?.linkedin || "https://linkedin.com/company/22veg",
    },
    {
      name: "Instagram",
      icon: InstagramIcon,
      href: cms?.socialLinks?.instagram || "https://instagram.com/22veg_uk",
    },
    {
      name: "Twitter",
      icon: TwitterIcon,
      href: cms?.socialLinks?.twitter || "https://x.com/22veg_uk",
    },
    ...(cms?.socialLinks?.youtube
      ? [{ name: "YouTube", icon: YouTubeIcon, href: cms.socialLinks.youtube }]
      : []),
    ...(cms?.socialLinks?.tiktok
      ? [{ name: "TikTok", icon: TikTokIcon, href: cms.socialLinks.tiktok }]
      : []),
    ...(cms?.socialLinks?.whatsapp
      ? [{ name: "WhatsApp", icon: WhatsAppIcon, href: cms.socialLinks.whatsapp }]
      : []),
    ...(cms?.socialLinks?.threads
      ? [{ name: "Threads", icon: ThreadsIcon, href: cms.socialLinks.threads }]
      : []),
    ...(Array.isArray(cms?.socialLinks?.customLinks)
      ? cms.socialLinks.customLinks
          .filter((link) => Boolean(link?.url) && (link.url.startsWith("http://") || link.url.startsWith("https://")))
          .map((link) => ({
            name: link.label || link.platform || "Link",
            icon: getCustomIcon(link.platform),
            href: link.url,
          }))
      : []),
  ];

  const handleScrollTo = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const elem = document.querySelector(href);
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer className="w-full bg-[#013220] text-white overflow-hidden">
      <div className="max-w-[1920px] mx-auto px-6 sm:px-12 md:px-20 lg:px-28 xl:px-36 py-12 sm:py-14">
        <motion.div
          variants={footerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col gap-8 sm:gap-10"
        >
          {/* Top Row: Social Media Icons (Left) & Nav Menu (Right) */}
          <div className="flex flex-col sm:flex-row items-center sm:items-center justify-between gap-6 sm:gap-4">
            {/* Social Media Links */}
            <div className="flex items-center gap-3">
              {dynamicSocialLinks.map((social) => {
                const IconComponent = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    whileHover={{
                      scale: 1.1,
                      backgroundColor: "rgba(255, 255, 255, 0.15)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-white flex items-center justify-center text-white transition-colors duration-200"
                  >
                    <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                  </motion.a>
                );
              })}
            </div>

            {/* Menu Links */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-base font-['Cormorant_Garamond']">
              <span className="text-white/80 font-light select-none">Menu</span>
              <span className="w-1 h-1 bg-white rounded-full select-none" />

              {menuLinks.map((item, idx) => (
                <React.Fragment key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleScrollTo(e, item.href)}
                    className="text-[#F0FDF4] hover:text-white transition-colors duration-200 cursor-pointer font-normal hover:underline underline-offset-4"
                  >
                    {item.label}
                  </a>
                  {idx < menuLinks.length - 1 && (
                    <span className="w-1 h-1 bg-white rounded-full select-none" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Thin Divider Line */}
          <div className="w-full h-px bg-white/20" />

          {/* Bottom Row: Copyright & Legal Links */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-base font-normal font-['Cormorant_Garamond'] text-white">
            <div>
              <span>© {companyName.toLowerCase().includes("wholesale") ? companyName : `${companyName} Wholesale Ltd`}</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              {legalLinks.map((legal, idx) => (
                <React.Fragment key={legal.label}>
                  {legal.href.startsWith('/') ? (
                    <Link
                      to={legal.href}
                      className="hover:text-white/80 transition-colors duration-200 cursor-pointer hover:underline underline-offset-4 focus:outline-none"
                    >
                      {legal.label}
                    </Link>
                  ) : (
                    <a
                      href={legal.href}
                      onClick={(e) => handleScrollTo(e, legal.href)}
                      className="hover:text-white/80 transition-colors duration-200 cursor-pointer hover:underline underline-offset-4 focus:outline-none"
                    >
                      {legal.label}
                    </a>
                  )}
                  {idx < legalLinks.length - 1 && (
                    <span className="w-1 h-1 bg-white rounded-full select-none" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
