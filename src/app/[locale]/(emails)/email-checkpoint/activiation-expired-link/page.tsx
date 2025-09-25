'use client';

import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {Container, Text, Title} from '@mantine/core';
import {IconInfoTriangleFilled} from '@tabler/icons-react';
import {ROUTES} from '@auth/_lib/constants/routes.constants';
import {useTranslations} from 'next-intl';
import ErrorsWrapperBackground from '@errors/_lib/components/errors-wrapper-background/errors-wrapper-background';
import {KbButton} from '@bloovo/web-core/ui';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const ActivationExpiredLink = (): React.ReactNode => {
	const t = useTranslations('errors');

	return (
		<ErrorsWrapperBackground>
			<Container ta="center" p="xl">
				<Title c={LAYOUT_COLORS.DANGER_COLOR} fz={120}>
					<IconInfoTriangleFilled
						strokeWidth={1}
						size={80}
						color="var(--mantine-color-danger-5)"
					/>
				</Title>
				<Title order={4}>{t('activation_link_expired')}</Title>
				<Text
					c={LAYOUT_COLORS.SUB_HEADING}
					w="450px"
					ta="center"
					mt="md"
					mb="lg"
				>
					{t('activation_link_expired_message')}
				</Text>
				<KbLink href={ROUTES.LANDING_PAGE}>
					<KbButton
						schema={{
							label: t('go_to_signin'),
							fullWidth: false,
							size: 'lg'
						}}
					/>
				</KbLink>
			</Container>
		</ErrorsWrapperBackground>
	);
};

export default ActivationExpiredLink;
