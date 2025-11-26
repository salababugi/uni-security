import { useCallback } from 'react';

type FeedbackType = 'success' | 'error' | 'neutral';

export const useInteractiveFeedback = () => {
  const triggerFeedback = useCallback((element: HTMLElement, type: FeedbackType = 'neutral') => {
    // Add green glow animation
    const originalBoxShadow = element.style.boxShadow;
    const originalOutline = element.style.outline;
    
    if (type === 'success' || type === 'neutral') {
      element.style.boxShadow = '0 0 20px rgba(0, 166, 118, 0.6), 0 0 40px rgba(0, 166, 118, 0.3)';
      element.style.outline = '1px solid rgba(0, 166, 118, 0.8)';
      element.style.transition = 'box-shadow 0.3s ease, outline 0.3s ease';
    } else if (type === 'error') {
      element.style.boxShadow = '0 0 20px rgba(239, 68, 68, 0.6), 0 0 40px rgba(239, 68, 68, 0.3)';
      element.style.outline = '1px solid rgba(239, 68, 68, 0.8)';
      element.style.transition = 'box-shadow 0.3s ease, outline 0.3s ease';
    }
    
    // Reset after animation
    setTimeout(() => {
      element.style.boxShadow = originalBoxShadow;
      element.style.outline = originalOutline;
    }, 600);
  }, []);

  const triggerRipple = useCallback((event: React.MouseEvent<HTMLElement>) => {
    const button = event.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.classList.add('ripple');

    button.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  }, []);

  return { triggerFeedback, triggerRipple };
};
