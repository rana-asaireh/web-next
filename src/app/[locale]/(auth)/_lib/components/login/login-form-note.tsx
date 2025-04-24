import {Group, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import JbLink from '@/core/ui/components/jb-link/jb-link';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {ROUTES} from '@auth/_lib/constants/constants';

const LoginFormNote: React.FC = () => {
	const t = useTranslations('auth');

	return (
		<Group gap="sm" mt={{xs: 'sm', md: 0}}>
			<Text c={LAYOUT_COLORS.SUB_HEADING}>{t('dont_have_account')}</Text>
			<JbLink href={ROUTES.SIGN_UP}>{t('sign_up')}</JbLink>
		</Group>
	);
};

export default LoginFormNote;
