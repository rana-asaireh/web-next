'use client';

import React from 'react';
import {IconArrowsExchange} from '@tabler/icons-react';
import {KbListSecondaryCard} from '@core-adapter/_lib/components/kb-list-secondary-card/kb-list-secondary-card';
import {useTranslations, useLocale} from 'next-intl';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import type {ICurrencyExchangeSettings} from '@system-admin/_lib/models/currency-exchange.interface';

export const CurrencyExchangeCard = ({
	item,
	onEdit
}: {
	item: ICurrencyExchangeSettings;
	onEdit: (item: ICurrencyExchangeSettings) => void;
}): React.ReactElement => {
	const t = useTranslations('system-admin.currency_exchange');
	const tOthers = useTranslations('others');
	const locale = useLocale();

	const title = `${getFieldTranslation({locale, field: item.from_currency})} - ${getFieldTranslation({
		locale,
		field: item.to_currency
	})}`;

	const subTitle = item.created_at ? `${t('created_on')}: ${formatDate({dateString: item.created_at, locale})}` : '';

	return (
		<KbListSecondaryCard
			item={{
				...item,
				name: title,
				canDeleted: false,
				canRestore: false
			}}
			icon={<IconArrowsExchange />}
			title={title}
			subTitle={subTitle}
			requiredPermissions={{
				add: [],
				edit: [],
				deleteRestore: []
			}}
			t={t}
			onClickEditButton={() => onEdit(item)}
			actionsModalSchema={{
				closeLabel: tOthers('close'),
				submitLabel: tOthers('submit')
			}}
		/>
	);
};
