'use client';

import {useEffect, useState} from 'react';
import {useLocale} from 'next-intl';
import useDropdownValues from '@settings/_lib/hooks/use-dropdown-values';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {
	convertSearchParamsToQueryString,
	getFieldTranslation,
	getStreamableFileUrl
} from '@bloovo/web-core/utils';
import {IKbListCardItem, TranslationDetails} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {
	ILookup,
	IUseLookupListWrapperProps,
	IUseLookupListWrapperReturn
} from '@settings/_lib/models/lookups.interface';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import LookupsFormModalFooter from '../components/lookups/lookups-form-modal-footer/lookups-form-modal-footer';

export const useLookupListWrapper = ({
	searchParams,
	icon,
	requiredPermissions,
	isDragList,
	t,
	onClickEditButton,
	onClickDeleteButton
}: IUseLookupListWrapperProps): IUseLookupListWrapperReturn => {
	const locale = useLocale().toUpperCase();
	const queryString = convertSearchParamsToQueryString({searchParams});

	const {data, isLoading, url, lookupType} = useDropdownValues({
		searchParams,
		t,
		isDragList,
		shouldHitLookupsListApi: true
	});
	const lookupDocsList = data?.docs || [];

	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	const [items, setItems] = useState<ILookup[] | IKbListCardItem[]>(
		lookupDocsList
	);
	useEffect(() => setItems(lookupDocsList), [data?.pages]);

	const buildSharedProps = ({item}: {item: ILookup}) => {
		const itemImage = item?.icon
			? getStreamableFileUrl({
				fileApiConfig: FILE_API_CONFIG,
				id: item?.icon
			})
			: undefined;

		return {
			item: {
				...item,
				deleted:
					lookupType === 'employer'
						? !!item.deleted
						: (item?.deleted ??
							!item?.[`${lookupType}_enabled` as keyof ILookup])
			},
			icon,
			iconImageSrc: itemImage,
			title:
				item?.name ||
				getFieldTranslation({
					field: item,
					translationKey: lookupType as keyof TranslationDetails,
					locale
				}),
			requiredPermissions: {
				edit: requiredPermissions?.edit as string[],
				deleteRestore: requiredPermissions?.deleteRestore as string[],
				add: requiredPermissions?.add as string[]
			},
			allowedUserTypes: [USER_TYPE.ADMIN],
			withBorder: false,
			Footer: LookupsFormModalFooter,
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
		data,
		url,
		lookupType,
		isLoading,
		lookupDocsList,
		items,
		setItems,
		buildSharedProps
	};
};
