import React, {ReactNode} from 'react';
import {Flex, Grid, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ROUTES} from '@auth/_lib/constants/constants';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {KbCopyRight} from '@bloovo/web-core/ui';

const KbMainFooter = (): ReactNode => {
	const t = useTranslations('auth');

	return (
		<Grid py="md">
			<GridCol span={{base: 12, sm: 6}}>
				<KbCopyRight schema={{fz: 'sm'}} />
			</GridCol>
			<GridCol span={{base: 12, sm: 6}}>
				<Flex gap={{base: 10, md: 20}} justify={{base: 'flex-end'}}>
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
				</Flex>
			</GridCol>
		</Grid>
	);
};

export default KbMainFooter;
