import {IconBriefcase} from '@tabler/icons-react';
import {ROUTES} from '@auth/_lib/constants/routes.constants';
import {ReactNode} from 'react';

// Define the register form cards with translations
export const getRegisterCards = ({
	t
}: {
	t: (_key: string) => string;
}): {icon: ReactNode; title: string; route: string}[] => {
	const iconStrokeWidth = '0.08rem';

	return [
		{
			icon: <IconBriefcase size={56} strokeWidth={iconStrokeWidth} />,
			title: t('jobseeker'),
			route: ROUTES.JOBSEEKER_REGISTER
		}
	];
};
