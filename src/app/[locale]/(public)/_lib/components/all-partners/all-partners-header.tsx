'use client';

import {Flex, Title} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbTopSearchPrimaryInput} from '@core-adapter/_lib/components/kb-top-search-primary-input/kb-top-search-primary-input';

const AllPartnersHeader = (): React.ReactNode => {
	const t = useTranslations('landing-page');

	return (
		<Flex
			gap={{base: 'md', sm: 'none'}}
			align={{sm: 'center'}}
			direction={{base: 'column', sm: 'row'}}
			justify="space-between"
		>
			<Title order={6}>{t('all_partner')}</Title>
			<KbTopSearchPrimaryInput />
		</Flex>
	);
};

export default AllPartnersHeader;
