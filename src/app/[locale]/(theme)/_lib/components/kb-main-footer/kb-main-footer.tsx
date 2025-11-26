import React, {ReactNode} from 'react';
import {Flex, Grid, GridCol} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ROUTES} from '@auth/_lib/constants/routes.constants';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {KbCopyRight} from '@bloovo/web-core/ui';

const baseUrl = process.env.NEXT_PUBLIC_FRONTEND_ENV;
const KbMainFooter = (): ReactNode => {
	const t = useTranslations('auth');

	return (
		<Grid py={{base: 'xs', sm: 'sm', md: 'md'}} gutter="none">
			<GridCol span={{base: 12, sm: 7}}>
				<KbCopyRight schema={{fz: {base: 'sm', sm: 'md'}}} />
			</GridCol>
			<GridCol span={{base: 12, sm: 5}}>
				<Flex
					gap={{base: 10, md: 20}}
					justify={{base: 'flex-start', sm: 'flex-end'}}
				>
					<KbLink
						styleProps={{
							fz: {base: 'xs', sm: 'sm'},
							c: LAYOUT_COLORS.HEADING
						}}
						href={`${baseUrl}${ROUTES.TERMS_AND_CONDITIONS}`}
						target="_blank"
					>
						{t('terms_and_conditions')}
					</KbLink>
					<KbLink
						styleProps={{
							fz: {base: 'xs', sm: 'sm'},
							c: LAYOUT_COLORS.HEADING
						}}
						href={`${baseUrl}${ROUTES.PRIVACY}`}
						target="_blank"
					>
						{t('privacy')}
					</KbLink>
				</Flex>
			</GridCol>
		</Grid>
	);
};

export default KbMainFooter;
