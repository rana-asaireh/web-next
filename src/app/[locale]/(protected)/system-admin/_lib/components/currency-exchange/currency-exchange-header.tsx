'use client';

import React from 'react';
import {Box, Flex} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {KbButton} from '@bloovo/web-core/ui';
import {IconPlus} from '@tabler/icons-react';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {SYSTEM_ADMIN_PERMISSIONS} from '@system-admin/_lib/permissions/system-admin.permissions';
import {useCurrencyExchangeActions} from '@locale/(protected)/system-admin/_lib/hooks/currency-exchange/use-currency-exchange-actions';
import {CurrencyExchangeModal} from '@locale/(protected)/system-admin/_lib/components/currency-exchange/currency-exchange-modal';

export const CurrencyExchangeHeader = (): React.ReactElement => {
	const t = useTranslations('currency_exchange');
	const {userFullData: user} = useCurrentUserContext() || {};
	const {openCreateModal, isOpenCreateModal, closeCreateModal} = useCurrencyExchangeActions();

	return (
		<>
			<Flex
				gap="sm"
				align="flex-start"
				justify={{base: 'flex-start', lg: 'flex-end'}}
				wrap={{base: 'wrap', md: 'nowrap'}}
				w="100%"
			>
				<KbProtected
					{...SYSTEM_ADMIN_PERMISSIONS.canCreateCurrencyExchange({
						user: user as IUserFullData
					})}
				>
					<Box w={{base: '100%', xs: 'auto'}}>
						<KbButton
							schema={{
								label: t('create_new'),
								size: 'lg',
								leftSection: <IconPlus size={20} stroke={2} />
							}}
							onClick={openCreateModal}
						/>
					</Box>
				</KbProtected>
			</Flex>
			<CurrencyExchangeModal opened={isOpenCreateModal} onClose={closeCreateModal} actionType="create" />
		</>
	);
};
