'use client';

import {Flex} from '@mantine/core';
import {KbCardActionButton} from '@bloovo/web-core/ui';
import {IconEye, IconEdit, IconTrash, IconRotate} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {useVisaManagement} from '@settings/_lib/hooks/visa-management/use-visa-management';
import {IVisaManagementActionsProps} from '@settings/_lib/models/visa-management.interface';
import {VISA_MANAGEMENT_PERMISSIONS} from '@/app/[locale]/settings/_lib/permissions/settings.visa-management.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';

const VisaManagementActions = ({
	visaItem,
	openDeleteModal,
	openRestoreModal,
	openViewDetailsModal
}: IVisaManagementActionsProps): React.ReactNode => {
	const {navigateToEdit} = useVisaManagement({});
	const {_id, deleted} = visaItem;

	return (
		<Flex gap="xs" justify="flex-start">
			{!deleted && (
				<KbProtected
					{...VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementUpdate()}
				>
					<KbCardActionButton
						wrapperSize="35px"
						color={LAYOUT_COLORS.BLACK}
						icon={IconEdit}
						onClick={() => navigateToEdit(_id)}
					/>
				</KbProtected>
			)}
			{!deleted && (
				<KbProtected
					{...VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementDelete()}
				>
					<KbCardActionButton
						wrapperSize="35px"
						color={LAYOUT_COLORS.DANGER_4}
						icon={IconTrash}
						onClick={() => openDeleteModal(visaItem)}
					/>
				</KbProtected>
			)}
			{deleted && (
				<KbProtected
					{...VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementDelete()}
				>
					<KbCardActionButton
						wrapperSize="35px"
						color={LAYOUT_COLORS.BLACK}
						icon={IconRotate}
						onClick={() => openRestoreModal(visaItem)}
					/>
				</KbProtected>
			)}
			{!deleted && (
				<KbProtected
					{...VISA_MANAGEMENT_PERMISSIONS.canViewVisaManagementSettingsDetails()}
				>
					<KbCardActionButton
						wrapperSize="35px"
						color={LAYOUT_COLORS.BLACK}
						icon={IconEye}
						onClick={() => openViewDetailsModal(visaItem)}
					/>
				</KbProtected>
			)}
		</Flex>
	);
};

export default VisaManagementActions;
