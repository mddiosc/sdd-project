import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Layout from './components/Layout';
import ErrorBoundary from './components/ErrorBoundary';
import NotFound from './pages/NotFound';
import LiveFlightDashboard from './pages/LiveFlightDashboard';
import FlightMap from './pages/FlightMap';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ErrorBoundary>
          <Layout>
            <Routes>
              <Route path="/" element={
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold">Welcome to the SDD Project</h2>
                  <p className="text-gray-600 dark:text-gray-400">
                    This project follows the Specification-Driven Development flow with OpenSpec.
                    Use <code className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">/opsx:propose</code> to start a new feature.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-6 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900 shadow-sm">
                      <h3 className="text-xl font-semibold mb-2 text-primary">Aviation Tracking</h3>
                      <p className="text-sm text-gray-500 mb-4">
                        Explore our new Live Flight Radar feature.
                      </p>
                      <div className="flex gap-2">
                        <Link 
                          to="/radar" 
                          className="inline-block px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                        >
                          Open List
                        </Link>
                        <Link 
                          to="/map" 
                          className="inline-block px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                        >
                          Open Map
                        </Link>
                      </div>
                    </div>
                    <div className="p-6 border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900 shadow-sm">
                      <h3 className="text-xl font-semibold mb-2">Stack</h3>
                      <ul className="list-disc list-inside space-y-1 text-sm text-gray-500">
                        <li>React 19 + TypeScript</li>
                        <li>Tailwind CSS v4</li>
                        <li>TanStack Query v5</li>
                        <li>Zustand + Persist</li>
                        <li>Orval (OpenAPI)</li>
                      </ul>
                    </div>
                  </div>
                </div>
              } />
              <Route path="/radar" element={<LiveFlightDashboard />} />
              <Route path="/map" element={<FlightMap />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Layout>
        </ErrorBoundary>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
