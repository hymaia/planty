import { useEffect } from 'react';
import faviconImage from 'figma:asset/e195e62beb05608ea1eabb94e7ef49d1b54a2733.png';

export default function Favicon() {
  useEffect(() => {
    // Remove existing favicons
    const existingFavicons = document.querySelectorAll("link[rel*='icon']");
    existingFavicons.forEach(favicon => favicon.remove());

    // Add new favicon
    const link = document.createElement('link');
    link.rel = 'icon';
    link.type = 'image/png';
    link.href = faviconImage;
    document.head.appendChild(link);

    // Also add apple-touch-icon for iOS
    const appleLink = document.createElement('link');
    appleLink.rel = 'apple-touch-icon';
    appleLink.href = faviconImage;
    document.head.appendChild(appleLink);

    // Update document title
    document.title = 'Planty - Mon Jardin Virtuel 🌿';
  }, []);

  return null;
}
