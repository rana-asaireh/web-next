'use client';

import React from 'react';
import {Box, Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import DropdownStatusSearch from '@theme/_lib/components/dropdown-status-search/dropdown-status-search';
import {CURRENCY_EXCHANGE_APIS} from '@system-admin/_lib/constants/apis';

export const CurrencyExchangeHeader = ({openCreateModal}: {openCreateModal: () => void}): React.ReactElement => {
	const t = useTranslations('system-admin.currency_exchange');

	return (
		<>
			<Flex
				gap="sm"
				align="flex-start"
				justify={{base: 'flex-start', lg: 'flex-end'}}
				wrap={{base: 'wrap', md: 'nowrap'}}
				w="100%"
			>
				<Box w={{base: '100%', sm: '50%', md: 166}}>
					<DropdownStatusSearch revalidateApiKey={CURRENCY_EXCHANGE_APIS.GET_ALL} />
				</Box>
				<Box flex={1} w={{base: '100%', lg: 'auto'}}>
					<KbButton
						schema={{
							label: t('create_new'),
							size: 'lg',
							leftSection: <IconPlus size={20} stroke={2} />
						}}
						onClick={openCreateModal}
					/>
				</Box>
			</Flex>
		</>
	);
};
