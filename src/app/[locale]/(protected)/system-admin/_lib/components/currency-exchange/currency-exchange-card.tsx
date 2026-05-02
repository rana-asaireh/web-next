'use client';

import React from 'react';
import {IconArrowsExchange} from '@tabler/icons-react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useTranslations, useLocale} from 'next-intl';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import type {ICurrencyExchangeSettings} from '@system-admin/_lib/models/currency-exchange.interface';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import type {IUserFullData} from '@users/_lib/models/user-data.interface';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {SYSTEM_ADMIN_PERMISSIONS} from '@system-admin/_lib/permissions/system-admin.permissions';
import {useCurrencyExchangeActions} from '@locale/(protected)/system-admin/_lib/hooks/currency-exchange/use-currency-exchange-actions';
import {CurrencyExchangeModal} from '@locale/(protected)/system-admin/_lib/components/currency-exchange/currency-exchange-modal';

export const CurrencyExchangeCard = ({item}: {item: ICurrencyExchangeSettings}): React.ReactElement => {
	const t = useTranslations('currency_exchange');
	const locale = useLocale();
	const {userFullData: user} = useCurrentUserContext() ?? {};
	const title = `${getFieldTranslation({locale, field: item.from_currency})} - ${getFieldTranslation({
		locale,
		field: item.to_currency
	})}`;
	const formattedCreatedOn = item.created_at
		? `${t('created_on')}: ${formatDate({
				dateString: item.created_at,
				locale
			})}`
		: '';
	const {handleEditClick, isOpenEditModal, closeEditModal, editingItem} = useCurrencyExchangeActions();

	return (
		<>
			<KbListSecondaryCard
				item={{
					...item,
					name: title,
					type: 'currency_exchange'
				}}
				icon={<IconArrowsExchange />}
				subTitle={formattedCreatedOn}
				requiredPermissions={{
					add: [],
					edit: SYSTEM_ADMIN_PERMISSIONS.canUpdateCurrencyExchange({user: user as IUserFullData})
						.requiredPermissions!,
					deleteRestore: []
				}}
				allowedUserTypes={[USER_TYPE.SYSTEM]}
				t={t}
				onClickEditButton={() => handleEditClick(item)}
				onClickDeleteButton={async () => undefined}
				actionsModalSchema={{
					closeLabel: t('close'),
					submitLabel: t('submit')
				}}
			/>
			<CurrencyExchangeModal
				opened={isOpenEditModal}
				onClose={closeEditModal}
				actionType="update"
				item={editingItem}
			/>
		</>
	);
};
