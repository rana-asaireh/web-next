import React, {ReactNode} from 'react';
import {Title, Center, Text, Container} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@core/ui/theme/constants';
import {IconMailForward} from '@tabler/icons-react';
import EmailCheckPointUserEmail from '@emails/_lib/components/email-checkpoint/email-checkpoint-user-email';
import JbPageFeedback from '@/core/ui/components/jb-page-feedback/jb-page-feedback';

const EmailCheckpointWrapper = (): ReactNode => {
	const t = useTranslations('auth');

	return (
		<JbPageFeedback
			title={
				<Title order={3} c={LAYOUT_COLORS.HEADING}>
					{t('check_your_email')}
				</Title>
			}
			subtitle={
				<Center mb="md" ta="center">
					<Container>
						<Text c={LAYOUT_COLORS.SUB_HEADING} mx="xs">
							{t('to_confirm_your_account')}
						</Text>
						<Text className="primary-color-light">
							<EmailCheckPointUserEmail />
						</Text>
					</Container>
				</Center>
			}
			icon={
				<IconMailForward
					stroke={1}
					size={90}
					className="primary-color-light"
				/>
			}
		/>
	);
};

export default EmailCheckpointWrapper;
