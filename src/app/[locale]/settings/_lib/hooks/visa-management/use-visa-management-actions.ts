'use client';

import {useTranslations} from 'next-intl';
import {IKbListSecondaryCardActions} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {useVisaManagement} from '@settings/_lib/hooks/visa-management/use-visa-management';
import {
	IUseVisaManagementActionsParams,
	IUseVisaManagementActionsReturn
} from '@settings/_lib/models/visa-management.interface';
import {VISA_MANAGEMENT_PERMISSIONS} from '@locale/settings/_lib/permissions/settings.visa-management.permissions';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
// IKbProtectedItem imported in models file; no direct usage needed here

export function useVisaManagementActions({
	visaItem
}: IUseVisaManagementActionsParams): IUseVisaManagementActionsReturn {
	const {navigateToEdit, deleteVisa} = useVisaManagement({});
	const {_id, deleted} = visaItem;

	const tVisa = useTranslations('visa_management');
	const tCore = useTranslations('core');
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

	const listActionsTranslations: ITranslateFunction = (key, _params) => {
		switch (key) {
			case 'delete_title':
				return tVisa('delete_visa_confirmation_title');
			case 'delete_content':
				return tVisa('delete_visa_confirmation');
			case 'restore_title':
				return tVisa('restore_visa_confirmation_title');
			case 'restore_content':
				return tVisa('restore_visa_confirmation');
			case 'submit':
				return tCore('submit');
			default:
				return key;
		}
	};

	const actionsItem = {
		_id,
		type: 'visa',
		name: String(visaItem.visa_number ?? _id),
		translations: {},
		canDeleted: !deleted,
		canRestore: deleted
	} as unknown as IKbListSecondaryCardActions['item'];

	const requiredPermissions = {
		add:
			VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementCreate()
				.requiredPermissions ?? [],
		edit:
			VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementUpdate()
				.requiredPermissions ?? [],
		deleteRestore:
			VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementDelete()
				.requiredPermissions ?? []
	};

	const allowedUserTypes =
		VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementDelete()
			.allowedUserTypes ?? [];

	const handleClickEdit = (): void => {
		navigateToEdit(_id);
	};

	const handleClickDeleteOrRestore = async (
		actionType: 'delete' | 'restore'
	): Promise<void> => {
		await deleteVisa({
			visaId: _id,
			restore: actionType === 'restore',
			t: listActionsTranslations
		});
	};

	const viewDetailsPermission =
		VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementSettingsDetails();

	return {
		actionsItem,
		requiredPermissions,
		allowedUserTypes,
		hasPermission,
		isAllowedUserTypeToPerformAction,
		t: listActionsTranslations,
		handleClickEdit,
		handleClickDeleteOrRestore,
		showViewButton: !deleted,
		viewDetailsPermission
	};
}
