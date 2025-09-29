'use client';

import {useEffect, useState} from 'react';
import {useLocale} from 'next-intl';
import useLookupValues from '@/app/[locale]/settings/_lib/hooks/use-lookup-values';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {
	ILookup,
	IUseLookupListWrapperProps,
	IUseLookupListWrapperReturn
} from '@settings/_lib/models/lookups.interface';
import LookupsFormModalFooter from '../components/lookups/lookups-form-modal-footer/lookups-form-modal-footer';
import {getSharedLookupItemProps} from '../utils/lookups';
import {LookupsType} from '../models/lookups.type';

export const useLookupListWrapper = ({
	searchParams,
	icon,
	requiredPermissions,
	listOrder = 'created_at:desc',
	t,
	onClickEditButton,
	onClickDeleteButton
}: IUseLookupListWrapperProps): IUseLookupListWrapperReturn => {
	const locale = useLocale().toUpperCase();
	const queryString = convertSearchParamsToQueryString({searchParams});

	const {lookupsData, lookupsLoading, url, lookupType} = useLookupValues({
		t,
		searchParams,
		listOrder,
		shouldHitLookupsListApi: true
	});
	const lookupDocsList = lookupsData?.docs || [];

	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	const [items, setItems] = useState<ILookup[] | IKbListCardItem[]>(
		lookupDocsList
	);
	useEffect(() => setItems(lookupDocsList), [lookupsData?.pages]);

	const buildSharedProps = ({item}: {item: ILookup}) => {
		return {
			...getSharedLookupItemProps({
				item,
				lookupType: lookupType as LookupsType,
				locale,
				icon,
				requiredPermissions
			}),
			withBorder: false,
			actionsModalSchema: {
				footer: LookupsFormModalFooter
			},
			t,
			onClickEditButton,
			onClickDeleteButton,
			hasPermission,
			isAllowedUserTypeToPerformAction
		};
	};

	return {
		locale,
		queryString,
		data: lookupsData,
		url,
		lookupType,
		isLoading: lookupsLoading,
		lookupDocsList,
		items,
		setItems,
		buildSharedProps
	};
};
