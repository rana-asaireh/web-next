'use client';

import {useMemo} from 'react';
import {useLocale} from 'next-intl';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {
	ILookup,
	IUseCustomLookupListWrapperReturn,
	IUseLookupListWrapperProps
} from '@settings/_lib/models/lookups.interface';
import {useParams} from 'next/navigation';
import {getSharedLookupItemProps} from '@settings/_lib/utils/lookups';
import {LookupsType} from '@settings/_lib/models/lookups.type';
import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';
import {IModalProps, Size, TypeModal} from '@bloovo/web-core/ui';
import {BASE_LOOKUPS_API_LINK} from '@settings/_lib/constants/api';

export const useCountryLookupList = ({
	searchParams,
	icon,
	requiredPermissions,
	withActions = true,
	withBorder = false,
	withTooltip = true,
	t,
	onClickEditButton,
	onClickDeleteButton
}: IUseLookupListWrapperProps): IUseCustomLookupListWrapperReturn => {
	const {lookupType} = useParams<{lookupType: LookupsType}>() ?? {};
	const locale = useLocale().toUpperCase();
	const queryString = convertSearchParamsToQueryString({searchParams});

	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	// Construct the URL for the countries lookup
	const url = useMemo(() => {
		const base = `${BASE_LOOKUPS_API_LINK}/countries?type=${lookupType}&sort=created_at:asc`;

		return queryString ? `${base}&${queryString.slice(1)}` : base;
	}, [lookupType, queryString]);

	const buildLookupItemSchema = ({item}: {item: ILookup}) => {
		return {
			...getSharedLookupItemProps({
				item,
				lookupType,
				locale,
				icon,
				requiredPermissions,
				withTooltip
			}),
			withBorder,
			withActions,
			actionsModalSchema: {
				footer: (props: Partial<IModalProps>) => (
					<KbModalFooter
						{...props}
						modalSchema={{type: 'danger', closeLabel: t('close')}}
					/>
				),
				size: 'md' as Size,
				type: 'danger' as TypeModal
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
		url,
		lookupType,
		buildLookupItemSchema
	};
};
