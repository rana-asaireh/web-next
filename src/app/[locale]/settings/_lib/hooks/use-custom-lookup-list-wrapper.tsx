'use client';

import {useLocale} from 'next-intl';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {
	ILookup,
	IUseCustomLookupListWrapperReturn,
	IUseLookupListWrapperProps
} from '@settings/_lib/models/lookups.interface';
import {useParams} from 'next/navigation';
import {getSharedLookupItemProps} from '../utils/lookups';
import {LookupsType} from '../models/lookups.type';
import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';
import {IModalProps} from '@bloovo/web-core/ui';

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
	const {lookupType} = useParams<{lookupType: LookupsType}>() ?? {};
	const locale = useLocale().toUpperCase();
	const queryString = convertSearchParamsToQueryString({searchParams});

	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	const buildLookupItemSharedProps = ({item}: {item: ILookup}) => {
		return {
			...getSharedLookupItemProps({
				item,
				lookupType,
				locale,
				icon,
				requiredPermissions
			}),
			withBorder,
			withActions,
			actionsModalSchema: {
				footer: (props: Partial<IModalProps>) => (
					<KbModalFooter {...props} modalSchema={{type: 'danger'}} />
				)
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
		buildLookupItemSharedProps
	};
};
