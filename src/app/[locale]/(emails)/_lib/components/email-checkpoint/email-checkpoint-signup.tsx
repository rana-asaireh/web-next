import React, {ReactNode} from 'react';
import {ThemeIcon, Title} from '@mantine/core';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {useTranslations} from 'next-intl';
import {IconCheckbox} from '@tabler/icons-react';
import {ROUTES} from '@auth/_lib/constants/constants';
import JbPageFeedback from '@/core/ui/components/jb-page-feedback/jb-page-feedback';

const EmailCheckPointSignup: () => ReactNode = () => {
	const t = useTranslations('auth');
	const buttonTitle = t('go_to_login');

	return (
		<JbPageFeedback
			title={
				<Title
					order={3}
					c={LAYOUT_COLORS.HEADING}
					className="white-space-pre-line"
					ta="center"
				>
					{t('email_confirmation')}
				</Title>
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
			route={ROUTES.LOGIN}
		/>
	);
};

export default EmailCheckPointSignup;
