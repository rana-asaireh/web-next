import React, {ReactNode} from 'react';
import {Text, ThemeIcon, Title} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {useTranslations} from 'next-intl';
import {IconCheckbox} from '@tabler/icons-react';
import JbPageFeedback from '@/core/ui/components/jb-page-feedback/jb-page-feedback';

const PasswordChangedWrapper: () => ReactNode = () => {
	const t = useTranslations('auth');
	const buttonTitle = t('back_to_sign_in');

	return (
		<JbPageFeedback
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
		/>
	);
};

export default PasswordChangedWrapper;
