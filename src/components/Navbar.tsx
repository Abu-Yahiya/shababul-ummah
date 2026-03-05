import logo from '@/assets/logo.png';
import { useLanguage } from '@/contexts/LanguageContext';
import { CalendarDays, Droplets, Globe, Heart, Home, Mail } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
	const location = useLocation();
	const { lang, setLang, t } = useLanguage();

	const links = [
		{ to: '/', label: t('nav.home'), icon: Home },
		{ to: '/events', label: t('nav.events'), icon: CalendarDays },
		{ to: '/blood-donors', label: t('nav.bloodDonors'), icon: Droplets },
		{ to: '/donate', label: t('nav.donate'), icon: Heart },
		{ to: '/contact', label: t('nav.contact'), icon: Mail },
	];

	const mobileLinks = links.slice(0, 4); // Show only 4 on mobile bottom bar

	const isActive = (path: string) => location.pathname === path;
	const toggleLang = () => setLang(lang === 'bn' ? 'en' : 'bn');

	return (
		<>
			{/* Desktop Navbar */}
			<nav className='fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b hidden md:block'>
				<div className='container flex items-center justify-between h-16'>
					<Link to='/' className='flex items-center gap-2'>
						<img
							src={logo}
							alt='Logo'
							className='w-9 h-9 rounded-full object-cover'
						/>
						<span className='font-serif text-xl font-bold text-primary'>
							{t('hero.title')}
						</span>
					</Link>
					<div className='flex gap-8 items-center'>
						{links.map((l) => (
							<Link
								key={l.to}
								to={l.to}
								className={`text-sm font-medium transition-colors hover:text-primary ${
									isActive(l.to) ? 'text-primary' : 'text-muted-foreground'
								}`}
							>
								{l.label}
							</Link>
						))}
						<button
							onClick={toggleLang}
							className='flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors border rounded-md px-3 py-1.5'
						>
							<Globe size={16} />
							{lang === 'bn' ? 'EN' : 'বাংলা'}
						</button>
					</div>
				</div>
			</nav>

			{/* Mobile Top Bar */}
			<div className='fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b md:hidden'>
				<div className='flex items-center justify-between px-4 h-14'>
					<Link to='/' className='flex items-center gap-2'>
						<img
							src={logo}
							alt='Logo'
							className='w-8 h-8 rounded-full object-cover'
						/>
						<span className='font-serif text-lg font-bold text-primary'>
							{t('hero.title')}
						</span>
					</Link>
					<button
						onClick={toggleLang}
						className='text-xs font-medium text-muted-foreground border rounded-md px-2 py-1'
					>
						{lang === 'bn' ? 'EN' : 'বাং'}
					</button>
				</div>
			</div>

			{/* Mobile Bottom Fixed Navbar */}
			<nav className='fixed bottom-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-t md:hidden safe-bottom'>
				<div className='flex items-center justify-around h-16'>
					{mobileLinks.map((l) => (
						<Link
							key={l.to}
							to={l.to}
							className={`flex flex-col items-center gap-1 px-3 py-2 text-xs font-medium transition-colors ${
								isActive(l.to) ? 'text-primary' : 'text-muted-foreground'
							}`}
						>
							<l.icon size={20} />
							<span>{l.label}</span>
						</Link>
					))}
				</div>
			</nav>
		</>
	);
};

export default Navbar;
