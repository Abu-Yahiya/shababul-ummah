import { useLanguage } from '@/contexts/LanguageContext';
import { Heart } from 'lucide-react';

const Footer = () => {
	const { t } = useLanguage();

	return (
		<footer className='bg-primary text-primary-foreground py-12'>
			<div className='container text-center space-y-4'>
				<h3 className='font-serif text-2xl font-bold'>{t('hero.title')}</h3>
				<p className='text-primary-foreground/70 text-sm max-w-md mx-auto'>
					{t('footer.tagline')}
				</p>
				<div className='flex items-center justify-center gap-1 text-sm text-primary-foreground/60 pt-4 border-t border-primary-foreground/10'>
					<Heart size={14} className='text-secondary fill-secondary' />
					<span>{t('footer.madeWith')}</span>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
