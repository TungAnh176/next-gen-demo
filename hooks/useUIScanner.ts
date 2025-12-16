import { useCallback } from 'react';
import { UIElementContext } from '../types';

export const useUIScanner = () => {
  const scanDOM = useCallback((): UIElementContext[] => {
    // Select all elements with the specific data attribute
    const elements = Array.from(document.querySelectorAll('[data-ai-id]'));
    
    return elements.map((el) => {
      const element = el as HTMLElement | HTMLInputElement | HTMLButtonElement;
      
      const id = element.getAttribute('data-ai-id') || '';
      const label = element.getAttribute('data-ai-label') || element.innerText || '';
      
      // Determine if disabled
      let isDisabled = false;
      if ('disabled' in element) {
        isDisabled = (element as any).disabled;
      }
      if (element.classList.contains('disabled') || element.getAttribute('aria-disabled') === 'true') {
        isDisabled = true;
      }

      // Get value if it's an input
      let value = '';
      if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA' || element.tagName === 'SELECT') {
        value = (element as HTMLInputElement).value;
      }

      return {
        id,
        label,
        state: isDisabled ? 'disabled' : 'enabled',
        value,
        page: window.location.hash.replace('#', '') || '/'
      };
    });
  }, []);

  return { scanDOM };
};