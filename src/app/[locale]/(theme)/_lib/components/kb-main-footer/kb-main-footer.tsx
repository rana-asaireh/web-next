import React, {ReactNode} from 'react';
import {Container, Flex, Group, Typography} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ROUTES} from '@auth/_lib/constants/constants';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';

const KbMainFooter = (): ReactNode => {
	const t = useTranslations('auth');

	return (
		<Container fluid h="100%">
			<Flex h="100%" justify="space-between" align="center">
				<Typography>
					{t('copyright', {date: new Date().getFullYear()})}
				</Typography>
				<Group gap="lg">
					<KbLink
						styleProps={{fz: 'sm', c: LAYOUT_COLORS.HEADING}}
						href={ROUTES.TERMS_AND_CONDITIONS}
					>
						{t('terms_and_conditions')}
					</KbLink>
					<KbLink
						styleProps={{fz: 'sm', c: LAYOUT_COLORS.HEADING}}
						href={ROUTES.PRIVACY}
					>
						{t('privacy')}
					</KbLink>
				</Group>
			</Flex>
		</Container>
	);
};

export default KbMainFooter;
