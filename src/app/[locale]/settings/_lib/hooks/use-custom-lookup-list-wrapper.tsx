'use client';

import {useLocale} from 'next-intl';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {
	convertSearchParamsToQueryString,
	getFieldTranslation
} from '@bloovo/web-core/utils';
import {TranslationDetails} from '@bloovo/web-core/ui';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {
	ILookup,
	IUseCustomLookupListWrapperReturn,
	IUseLookupListWrapperProps
} from '@settings/_lib/models/lookups.interface';
import {useParams} from 'next/navigation';

export const useCustomLookupListWrapper = ({
	searchParams,
	icon,
	requiredPermissions,
	withActions = true,
	withBorder = false,
	t,
	onClickEditButton,
	onClickDeleteButton
}: IUseLookupListWrapperProps): IUseCustomLookupListWrapperReturn => {
	const {lookupType} = useParams<{lookupType: string}>() ?? {};
	const locale = useLocale().toUpperCase();
	const queryString = convertSearchParamsToQueryString({searchParams});
	const normalizedType = lookupType;

	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	const buildSharedProps = ({item}: {item: ILookup}) => {
		const isDeletedLookupItem =
			lookupType === 'employer'
				? !!item.deleted
				: (item?.deleted ??
					!item?.[`${normalizedType}_enabled` as keyof ILookup]);

		return {
			item: {
				...item,
				deleted: isDeletedLookupItem
			},
			icon,
			title:
				item?.name ||
				getFieldTranslation({
					field: item,
					translationKey: normalizedType as keyof TranslationDetails,
					locale
				}),
			requiredPermissions: {
				edit: requiredPermissions?.edit as string[],
				deleteRestore: requiredPermissions?.deleteRestore as string[],
				add: requiredPermissions?.add as string[]
			},
			allowedUserTypes: [USER_TYPE.ADMIN],
			withCustomFooter: true,
			withBorder,
			withActions,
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
		buildSharedProps
	};
};
