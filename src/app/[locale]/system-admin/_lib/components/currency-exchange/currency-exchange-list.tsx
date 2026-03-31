'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useCurrencyExchangeList} from '@system-admin/_lib/hooks/currency-exchange/use-currency-exchange-list';
import {CURRENCY_EXCHANGE_APIS} from '@system-admin/_lib/constants/apis';
import {CurrencyExchangeHeader} from './currency-exchange-header';
import {CurrencyExchangeCard} from './currency-exchange-card';
import type {ICurrencyExchangeSettings} from '@system-admin/_lib/models/currency-exchange.interface';
import {useCurrencyExchangeActions} from '@system-admin/_lib/hooks/currency-exchange/use-currency-exchange-actions';
import {CurrencyExchangeCreateModal} from './currency-exchange-create-modal';
import {CurrencyExchangeEditModal} from './currency-exchange-edit-modal';

const CurrencyExchangeList = (): React.ReactElement => {
	const {data, isLoading, error} = useCurrencyExchangeList();
	const {docs = [], totalDocs, page = 1, totalPages} = data || {};
	const actions = useCurrencyExchangeActions();

	return (
		<>
			<KbPrimaryListLayout
				headerSecondaryChildren={<CurrencyExchangeHeader openCreateModal={actions.openCreateModal} />}
				isLoading={isLoading}
				error={error}
				page={page}
				pages={totalPages}
				totalDocs={totalDocs}
				numberOfRightActions={1}
				numberOfLoadingActions={2}
				searchResetConfig={{
					keysToRevalidate: [CURRENCY_EXCHANGE_APIS.GET_ALL]
				}}
				searchCustomConfigs={{
					customSearchKey: 'term'
				}}
			>
				<SimpleGrid cols={{base: 1, lg: 2}} spacing="md">
					{docs.map((item: ICurrencyExchangeSettings) => (
						<CurrencyExchangeCard key={item._id} item={item} onEdit={actions.openEditModal} />
					))}
				</SimpleGrid>
			</KbPrimaryListLayout>

			<CurrencyExchangeCreateModal
				opened={actions.isOpenCreateModal}
				onClose={actions.closeCreateModal}
				isSubmitting={actions.isSubmitting}
				onSubmit={actions.createCurrencyExchange}
			/>
			<CurrencyExchangeEditModal
				opened={actions.isOpenEditModal}
				onClose={actions.closeEditModal}
				item={actions.editingItem}
				isSubmitting={actions.isSubmitting}
				onSubmit={async (values) => {
					if (!actions.editingItem?._id) return;
					await actions.updateCurrencyExchange({id: actions.editingItem._id, payload: values});
				}}
			/>
		</>
	);
};

export default CurrencyExchangeList;
