import { setupWorker } from 'msw/browser';
import { handlers } from './handlers.js';

// Setup MSW worker for browser
export const worker = setupWorker(...handlers);

// Start the worker
export const startMockServer = async () => {
  if (typeof window !== 'undefined' && import.meta.env.DEV) {
    try {
      await worker.start({
        onUnhandledRequest: 'bypass',
        // MSW will auto-detect the service worker in public directory
      });
      console.log('✅ MSW Mock Server started successfully');
    } catch (error) {
      console.warn('⚠️ MSW failed to start:', error.message);
      console.warn('💡 Solution: Restart your dev server (npm run dev)');
      console.warn('The app will continue, but API calls will not be mocked.');
    }
  }
};
