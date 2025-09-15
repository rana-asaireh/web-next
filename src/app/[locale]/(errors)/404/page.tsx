'use client';

import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {Container, Text, Title} from '@mantine/core';
import {IconExclamationCircle} from '@tabler/icons-react';
import {ROUTES} from '@auth/_lib/constants/constants';
import {useTranslations} from 'next-intl';
import ErrorsWrapperBackground from '../_lib/components/errors-wrapper-background/errors-wrapper-background';
import {KbButton} from '@bloovo/web-core/ui';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {KbBack} from '@core-adapter/_lib/components/kb-back/kb-back';

export default function Custom404(): React.ReactNode {
	const t = useTranslations('errors');

	return (
		<ErrorsWrapperBackground>
			<Container ta="center" p="xl">
				<KbBack route={ROUTES.LANDING_PAGE} />
				<Title c={LAYOUT_COLORS.DANGER_COLOR} fz={120}>
					4
					<IconExclamationCircle
						strokeWidth={1}
						size={80}
						color="var(--mantine-color-danger-5)"
					/>
					4
				</Title>
				<Title order={4} mt="lg">
					{t('not_found_title')}
				</Title>
				<Text c={LAYOUT_COLORS.SUB_HEADING} fz="xl" mt="md" mb="lg">
					{t('not_found_content')}
				</Text>
				<KbLink href={ROUTES.LANDING_PAGE}>
					<KbButton
						schema={{
							label: t('back_to_home'),
							fullWidth: false,
							size: 'lg'
						}}
					/>
				</KbLink>
			</Container>
		</ErrorsWrapperBackground>
	);
}
