'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useCurrencyExchangeList} from '@locale/(protected)/system-admin/_lib/hooks/currency-exchange/use-currency-exchange-list';
import {CURRENCY_EXCHANGE_APIS} from '@system-admin/_lib/constants/apis';
import {CurrencyExchangeHeader} from '@locale/(protected)/system-admin/_lib/components/currency-exchange/currency-exchange-header';
import {CurrencyExchangeCard} from '@locale/(protected)/system-admin/_lib/components/currency-exchange/currency-exchange-card';
import {ICurrencyExchangeSettings} from '@system-admin/_lib/models/currency-exchange.interface';

const CurrencyExchangeListPage = (): React.ReactElement => {
	const {data, isLoading, error} = useCurrencyExchangeList();
	const {docs = [], totalDocs, page = 1, totalPages} = data ?? {};

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<CurrencyExchangeHeader />}
			isLoading={isLoading}
			error={error}
			page={page}
			pages={totalPages}
			totalDocs={totalDocs}
			numberOfRightActions={1}
			numberOfLoadingActions={1}
			searchResetConfig={{
				keysToRevalidate: [CURRENCY_EXCHANGE_APIS.GET_ALL_CURRENCY_EXCHANGE]
			}}
			searchCustomConfigs={{
				customSearchKey: 'name'
			}}
		>
			<SimpleGrid cols={{base: 1, md: 2}} spacing="md">
				{docs.map((item: ICurrencyExchangeSettings) => (
					<CurrencyExchangeCard key={item._id} item={item} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default CurrencyExchangeListPage;
