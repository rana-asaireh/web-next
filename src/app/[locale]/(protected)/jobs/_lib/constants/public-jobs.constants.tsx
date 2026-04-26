import {IconBrandFacebook, IconBrandX, IconBrandLinkedin, IconBrandWhatsapp} from '@tabler/icons-react';

export const SOCIAL_BUTTONS_URL = {
	FACEBOOK: 'https://www.facebook.com/sharer/sharer.php?u=',
	TWITTER: 'https://twitter.com/intent/tweet?url=',
	LINKEDIN: 'https://www.linkedin.com/sharing/share-offsite/?url=',
	WHATSAPP: 'https://api.whatsapp.com/send?text='
};

export const APPLICATIONS_SOURCE = {
	FACEBOOK: 'facebook',
	TWITTER: 'twitter',
	LINKEDIN: 'linkedin',
	WHATSAPP: 'whatsapp',
	EMAIL: 'email',
	COPIED: 'copied'
};

export const SOCIAL_ICONS_MAP: Record<string, React.ReactNode> = {
	facebook: <IconBrandFacebook size={32} />,
	x: <IconBrandX size={32} />,
	linkedin: <IconBrandLinkedin size={32} />,
	whatsapp: <IconBrandWhatsapp size={32} />
};
