import {Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {ROUTES} from '@auth/_lib/constants/constants';

const EmployerRegisterFormNote: React.FC = () => {
	const t = useTranslations('auth');

	return (
		<Text c={LAYOUT_COLORS.SUB_HEADING} component="span">
			<Text fz="md">{t('terms_text')}</Text>
			<JbLink
				href={ROUTES.TERMS_AND_CONDITIONS}
				color={LAYOUT_COLORS.SUB_HEADING}
				underline="always"
			>
				{t('terms_of_service')}
			</JbLink>
			{t('comma')}
			<JbLink
				href={ROUTES.PRIVACY}
				color={LAYOUT_COLORS.SUB_HEADING}
				underline="always"
			>
				{t('privacy_policy')}
			</JbLink>
		</Text>
	);
};

export default EmployerRegisterFormNote;
