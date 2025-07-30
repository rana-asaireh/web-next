'use client';

import React, {ReactNode} from 'react';
import {Text, ThemeIcon, Title} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useTranslations} from 'next-intl';
import {IconCheckbox} from '@tabler/icons-react';
import {logout} from '@auth/_lib/utils/authorization-managment';
import KbPageFeedback from '@emails/_lib/components/kb-page-feedback/kb-page-feedback';

const EmployerRegistrationCompletedWrapper: () => ReactNode = () => {
	const t = useTranslations('auth');
	const buttonTitle = t('back_to_sign_in_page');
	const onClick = () => {
		logout();
	};

	return (
		<KbPageFeedback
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
