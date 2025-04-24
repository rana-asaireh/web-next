'use client';

import React, {ReactNode} from 'react';
import {Text, ThemeIcon, Title} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {useTranslations} from 'next-intl';
import {IconCheckbox} from '@tabler/icons-react';
import {logout} from '@auth/_lib/utils/authorization-managment';
import JbPageFeedback from '@/core/ui/components/jb-page-feedback/jb-page-feedback';

const EmployerRegistrationCompletedWrapper: () => ReactNode = () => {
	const t = useTranslations('auth');
	const buttonTitle = t('back_to_sign_in_page');
	const onClick = () => {
		logout();
	};

	return (
		<JbPageFeedback
			title={
				<Title order={5} c={LAYOUT_COLORS.HEADING}>
					{t('activation_needed')}
				</Title>
			}
			subtitle={
				<Text
					c={LAYOUT_COLORS.SUB_HEADING}
					mb="md"
					ta="center"
					className="white-space-pre-line"
				>
					{t(
						'to_continue_using_jobbit_your_admin_must_activate_your_account'
					)}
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
			onClick={() => onClick()}
		/>
	);
};

export default EmployerRegistrationCompletedWrapper;
