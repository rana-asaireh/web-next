import React, {ReactNode} from 'react';
import {Flex, SimpleGrid} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ROUTES} from '@auth/_lib/constants/constants';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {KbCopyRight} from '@bloovo/web-core/ui';

const KbMainFooter = (): ReactNode => {
	const t = useTranslations('auth');

	return (
		<SimpleGrid cols={{base: 1, md: 2}} ta={{base: 'center', md: 'unset'}}>
			<KbCopyRight schema={{fz: 'md'}} />
			<Flex gap="lg" justify={{base: 'center', md: 'flex-end'}}>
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
		</SimpleGrid>
	);
};

export default KbMainFooter;
