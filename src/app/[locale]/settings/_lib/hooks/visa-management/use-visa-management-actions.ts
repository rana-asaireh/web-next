'use client';

import {useTranslations} from 'next-intl';
import {IKbListSecondaryCardActions} from '@bloovo/web-core/ui';
// import {ITranslateFunction} from '@bloovo/web-core/models';
import {useVisaManagement} from '@settings/_lib/hooks/visa-management/use-visa-management';
import {
	IUseVisaManagementActionsParams,
	IUseVisaManagementActionsReturn
} from '@settings/_lib/models/visa-management.interface';
import {VISA_MANAGEMENT_PERMISSIONS} from '@locale/settings/_lib/permissions/settings.visa-management.permissions';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';

export function useVisaManagementActions({
	visaItem
}: IUseVisaManagementActionsParams): IUseVisaManagementActionsReturn {
	const {navigateToEdit, deleteVisa} = useVisaManagement({});
	const {_id, deleted} = visaItem;

	const tVisa = useTranslations('visa_management');
	// const tCore = useTranslations('core');
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();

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
			t: tVisa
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
		t: tVisa,
		handleClickEdit,
		handleClickDeleteOrRestore,
		showViewButton: !deleted,
		viewDetailsPermission
	};
}
