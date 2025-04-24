'use client';

import {Flex, Title} from '@mantine/core';
import TopSearchPrimaryInput from '@/core/ui/components/jb-top-shared-bar/top-search-primary-input';
import {useTranslations} from 'next-intl';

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
			<TopSearchPrimaryInput />
		</Flex>
	);
};

export default AllPartnersHeader;
