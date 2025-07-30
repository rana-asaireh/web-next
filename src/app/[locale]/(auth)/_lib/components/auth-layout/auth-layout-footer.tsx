import React from 'react';
import {Container, Group} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ROUTES} from '@auth/_lib/constants/constants';
import {KbCopyRight} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const AuthFooter: React.FC = () => {
	const t = useTranslations('auth');

	return (
		<Container size="xl" pb="xl" pt={{sm: 'lg', lg: 0}}>
			<Group justify="space-between" align="center">
				<KbCopyRight />
				<Group gap="xl">
					<KbLink
						href={ROUTES.TERMS_AND_CONDITIONS}
						color={LAYOUT_COLORS.HEADING}
					>
						{t('terms_and_conditions')}
					</KbLink>
					<KbLink href={ROUTES.PRIVACY} color={LAYOUT_COLORS.HEADING}>
						{t('privacy')}
					</KbLink>
				</Group>
			</Group>
		</Container>
	);
};

export default AuthFooter;
