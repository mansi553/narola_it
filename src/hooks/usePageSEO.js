import { useEffect } from 'react';

export function usePageSEO({ title, description }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | NAROLA INFOTECH`
      : "NAROLA INFOTECH | Building Tomorrow's Technology, Today";
    document.title = fullTitle;

    if (description) {
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.name = 'description';
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    }
  }, [title, description]);
}
