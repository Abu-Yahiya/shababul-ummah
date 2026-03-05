import heroBg from '@/assets/hero-bg.jpg';
import logo from '@/assets/logo.png';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { BookOpen, CalendarDays, Droplets, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const stats = [
	{ icon: Users, key: 'stats.members' as const, value: '50+' },
	{ icon: CalendarDays, key: 'stats.events' as const, value: '30+' },
	{ icon: Droplets, key: 'stats.bloodDonors' as const, value: '100+' },
	{ icon: BookOpen, key: 'stats.dawahCards' as const, value: '5000+' },
];

const HeroSection = () => {
	const { t, toBn } = useLanguage();

	return (
		<section className='relative min-h-[85vh] flex items-center justify-center overflow-hidden'>
			<img
				src={heroBg}
				alt='Islamic landscape with mosque silhouette at sunset'
				className='absolute inset-0 w-full h-full object-cover'
				loading='eager'
			/>
			<div className='absolute inset-0 hero-overlay' />
			<div className='relative z-10 container text-center text-primary-foreground space-y-6 animate-fade-in-up px-4'>
				<img
					src={logo}
					alt='Ash-Shababul Ummah Logo'
					className='w-20 h-20 mx-auto rounded-full border-2 border-secondary/40 shadow-lg'
				/>
				<p className='text-secondary font-semibold tracking-widest uppercase text-sm'>
					{t('hero.bismillah')}
				</p>
				<h1 className='font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-balance leading-tight'>
					{t('hero.title')}
				</h1>
				<p className='text-base sm:text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto'>
					{t('hero.subtitle')}
				</p>
				<div className='flex flex-wrap gap-3 sm:gap-4 justify-center pt-4'>
					<Button
						size='xl'
						className='gold-gradient text-primary-foreground font-semibold border-0 hover:opacity-90'
						asChild
					>
						<Link to='/donate'>{t('hero.donateNow')}</Link>
					</Button>
					<Button
						size='xl'
						variant='default'
						className='border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10'
						asChild
					>
						<Link to='/blood-donors'>{t('hero.findBloodDonor')}</Link>
					</Button>
				</div>

				{/* Stats */}
				<div className='grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 pt-8 max-w-3xl mx-auto'>
					{stats.map((s) => (
						<div
							key={s.key}
							className='bg-primary-foreground/10 backdrop-blur-sm rounded-lg p-3 sm:p-4 border border-primary-foreground/10'
						>
							<s.icon size={22} className='mx-auto mb-2 text-secondary' />
							<p className='text-xl sm:text-2xl font-bold text-primary-foreground'>
								{toBn(s.value)}
							</p>
							<p className='text-xs text-primary-foreground/70'>{t(s.key)}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default HeroSection;
