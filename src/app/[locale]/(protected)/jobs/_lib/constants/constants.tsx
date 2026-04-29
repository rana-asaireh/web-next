import {IconBrandFacebook, IconBrandX, IconBrandLinkedin, IconBrandWhatsapp} from '@tabler/icons-react';

export const JOB_STATUS = {
	PUBLISHED: 'Published',
	DRAFT: 'Draft',
	CANCELLED: 'Cancelled',
	EXPIRED: 'Expired'
};

export const STAGES_ORDER = {
	UNSUCCESSFUL: 1000,
	SUCCESSFUL: 999,
	JUNK: 2000
};

export const PRE_OFFER_STATUS = {
	WAITING: 'WAITING',
	ACCEPTED: 'ACCEPTED',
	REJECTED: 'REJECTED',
	PENDING: 'PENDING'
};

export const CAROUSEL_AUTOPLAY_DELAY = 5000;

export const ALL_APPLICATIONS_STAGE_NAME = 'all_applications';

export const DEFAULT_BENEFIT_ICON = 'IconGift';
export const SHARED_APPLICANTS_STATUS = {
	PENDING: 'pending',
	COMPLETED: 'completed'
};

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
