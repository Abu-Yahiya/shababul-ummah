import { Toaster as Sonner } from '@/components/ui/sonner';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ActivityDetail from './pages/ActivityDetail';
import BloodDonors from './pages/BloodDonors';
import Contact from './pages/Contact';
import Donate from './pages/Donate';
import EventDetail from './pages/EventDetail';
import Events from './pages/Events';
import Index from './pages/Index';
import NotFound from './pages/NotFound';

const queryClient = new QueryClient();

const App = () => (
	<QueryClientProvider client={queryClient}>
		<TooltipProvider>
			<LanguageProvider>
				<Toaster />
				<Sonner />
				<BrowserRouter>
					<Routes>
						<Route path='/' element={<Index />} />
						<Route path='/blood-donors' element={<BloodDonors />} />
						<Route path='/events' element={<Events />} />
						<Route path='/events/:id' element={<EventDetail />} />
						<Route path='/activities/:id' element={<ActivityDetail />} />
						<Route path='/donate' element={<Donate />} />
						<Route path='/contact' element={<Contact />} />
						<Route path='*' element={<NotFound />} />
					</Routes>
				</BrowserRouter>
			</LanguageProvider>
		</TooltipProvider>
	</QueryClientProvider>
);

export default App;
