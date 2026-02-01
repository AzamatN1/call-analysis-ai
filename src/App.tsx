import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { router } from './routes/router';

// Optimal boshqaruv paneli sozlamalari bilan React Query mijozini ishga tushirish
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Oyna fokusi qo'llanilganda qayta so'rovni o'chiring
      retry: 1, // Xatoda takroriy urinishlar soni
      staleTime: 1000 * 60 * 5, 
    },
  },
});

const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
        <RouterProvider router={router} />
      </div>
    </QueryClientProvider>
  );
};

export default App;