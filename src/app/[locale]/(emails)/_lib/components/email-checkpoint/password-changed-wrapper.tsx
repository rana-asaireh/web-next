import React, {ReactNode} from 'react';
import {Text, ThemeIcon, Title} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useTranslations} from 'next-intl';
import {IconCheckbox} from '@tabler/icons-react';
import KbPageFeedback from '@emails/_lib/components/kb-page-feedback/kb-page-feedback';
import {useRouter} from 'next/navigation';

const PasswordChangedWrapper: () => ReactNode = () => {
	const t = useTranslations('auth');
	const router = useRouter();
	const buttonTitle = t('back_to_sign_in');

	return (
		<KbPageFeedback
			title={
				<Title order={3} c={LAYOUT_COLORS.HEADING}>
					{t('password_changed')}
				</Title>
			}
			subtitle={
				<Text c={LAYOUT_COLORS.SUB_HEADING} mb="md">
					{t('password_set_successfully')}
				</Text>
			}
			buttonTitle={buttonTitle}
			icon={
				<ThemeIcon
					color={LAYOUT_COLORS.SUCCESS_COLOR}
					size={90}
					variant="subtle"
				>
					<IconCheckbox size={90} stroke={1} />
				</ThemeIcon>
			}
			onClick={() => router.push('/login')}
		/>
	);
};

export default PasswordChangedWrapper;
