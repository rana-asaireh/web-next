import {Flex, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ROUTES} from '@auth/_lib/constants/routes.constants';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const RegisterFormLegalNotice: React.FC = () => {
	const t = useTranslations('auth');

	return (
		<Flex c={LAYOUT_COLORS.SUB_HEADING} component="span" wrap="wrap">
			<Text pe="xs">{t('terms_text')}</Text>
			<KbLink
				href={ROUTES.TERMS_AND_CONDITIONS}
				color={LAYOUT_COLORS.SUB_HEADING}
				underline="always"
			>
				{t('terms_of_service')}
			</KbLink>
			<Text pe="xs">{t('comma')}</Text>
			<KbLink
				href={ROUTES.PRIVACY}
				color={LAYOUT_COLORS.SUB_HEADING}
				underline="always"
			>
				{t('privacy_policy')}
			</KbLink>
		</Flex>
	);
};

export default RegisterFormLegalNotice;
