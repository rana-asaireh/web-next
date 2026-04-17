import {
	IconBrandLinkedin,
	IconBrandFacebook,
	IconBrandX,
	IconBrandWhatsapp,
	IconMail,
	IconWorld,
	IconBuilding,
	IconProps
} from '@tabler/icons-react';
import {ComponentType} from 'react';

export const JOB_SOURCES_CONFIG: Record<
	string,
	{
		icon: ComponentType<IconProps>;
		color: string;
	}
> = {
	facebook: {icon: IconBrandFacebook, color: '#1877F2'},
	twitter: {icon: IconBrandX, color: '#000000'},
	whatsapp: {icon: IconBrandWhatsapp, color: '#25D366'},
	linkedin: {icon: IconBrandLinkedin, color: '#0077b5'},
	email: {icon: IconMail, color: '#868e96'},
	gulf: {icon: IconWorld, color: '#00AEEF'},
	'gulf.com': {icon: IconWorld, color: '#00AEEF'},
	default: {icon: IconBuilding, color: '#868e96'}
};

export const DEFAULT_JOB_SOURCES = [
	{source: 'facebook', ...JOB_SOURCES_CONFIG.facebook},
	{source: 'twitter', ...JOB_SOURCES_CONFIG.twitter},
	{source: 'whatsapp', ...JOB_SOURCES_CONFIG.whatsapp},
	{source: 'linkedin', ...JOB_SOURCES_CONFIG.linkedin},
	{source: 'email', ...JOB_SOURCES_CONFIG.email}
];
