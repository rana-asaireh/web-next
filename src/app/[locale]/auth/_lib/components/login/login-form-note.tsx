'use client';

import {Group, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ROUTES} from '@auth/_lib/constants/routes.constants';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const LoginFormNote: React.FC = () => {
	const t = useTranslations('auth');

	return (
		<Group gap="sm" mt={{xs: 'sm', md: 0}}>
			<Text c={LAYOUT_COLORS.SUB_HEADING}>{t('dont_have_account')}</Text>
			<KbLink href={ROUTES.SIGN_UP}>{t('sign_up')}</KbLink>
		</Group>
	);
};

export default LoginFormNote;
