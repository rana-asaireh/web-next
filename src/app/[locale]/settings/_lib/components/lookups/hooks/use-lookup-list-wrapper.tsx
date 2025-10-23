'use client';

import {useEffect, useState} from 'react';
import {useLocale} from 'next-intl';
import useLookupValues from '@settings/_lib/components/lookups/hooks/use-lookup-values';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {IKbListCardItem, IModalProps, TypeModal} from '@bloovo/web-core/ui';
import {
	ILookup,
	IUseLookupListWrapperProps,
	IUseLookupListWrapperReturn
} from '@settings/_lib/models/lookups.interface';
import {getSharedLookupItemProps} from '@settings/_lib/utils/lookups';
import {LookupsType} from '@settings/_lib/models/lookups.type';
import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';

/**
 * Custom hook `useLookupListWrapper`
 *
 * This hook centralizes the logic for rendering and managing a list of lookup values.
 * It handles:
 *
 * - Converting `searchParams` into a query string for API requests.
 * - Fetching lookup values via `useLookupValues` and exposing loading state, data, and URL.
 * - Managing local `items` state that mirrors the fetched list of lookup documents.
 * - Checking user permissions with `useLoggedInUserPermissions` to control which actions are allowed.
 * - Providing a helper (`buildLookupItemSchema`) that prepares all the shared props
 *   needed to render each lookup item card (title, icon, locale, permissions, modal schema, etc.).
 *
 * The hook returns all necessary data and methods (`locale`, `queryString`, `data`, `items`, etc.)
 * so that UI components can directly consume them without duplicating lookup-related logic.
 */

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

	const {lookupsData, lookupsLoading, url, lookupType, lookupValue} =
		useLookupValues({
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
	useEffect(() => setItems(lookupDocsList), [lookupsData]);

	const buildLookupItemSchema = ({item}: {item: ILookup}) => {
		return {
			...getSharedLookupItemProps({
				item,
				lookupType: lookupType as LookupsType,
				locale,
				icon,
				requiredPermissions,
				lookupValue,
				t
			}),
			withBorder: false,
			actionsModalSchema: {
				footer: (props: Partial<IModalProps>) => (
					<KbModalFooter {...props} modalSchema={{type: 'danger'}} />
				),
				type: 'danger' as TypeModal,
				closeLabel: t('close')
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
		lookupValue,
		isLoading: lookupsLoading,
		lookupDocsList,
		items,
		setItems,
		buildLookupItemSchema
	};
};
