'use client';

import {Flex} from '@mantine/core';
import {IconEye} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {
	KbCardActionButton,
	KbListSecondaryCardActions
} from '@bloovo/web-core/ui';
import {KbModalFooter} from '@core-adapter/_lib/components/kb-modal/kb-modal-footer';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {useVisaManagementActions} from '@settings/_lib/hooks/visa-management/use-visa-management-actions';
import {IVisaManagementActionsProps} from '@settings/_lib/models/visa-management.interface';

const VisaManagementActions = ({
	visaItem,
	openViewDetailsModal
}: IVisaManagementActionsProps): React.ReactNode => {
	const {
		actionsItem,
		requiredPermissions,
		allowedUserTypes,
		hasPermission,
		isAllowedUserTypeToPerformAction,
		t,
		handleClickEdit,
		handleClickDeleteOrRestore,
		showViewButton,
		viewDetailsPermission
	} = useVisaManagementActions({visaItem});

	return (
		<Flex gap="sm" justify="flex-start">
			<KbListSecondaryCardActions
				requiredPermissions={requiredPermissions}
				allowedUserTypes={allowedUserTypes}
				item={actionsItem}
				t={t}
				hasPermission={hasPermission}
				isAllowedUserTypeToPerformAction={
					isAllowedUserTypeToPerformAction
				}
				onClickEditButton={() => handleClickEdit()}
				onClickDeleteButton={({actionType}) =>
					handleClickDeleteOrRestore(
						actionType as 'delete' | 'restore'
					)
				}
				actionsModalSchema={{
					size: 'md',
					footer: (modalProps) => (
						<KbModalFooter
							{...modalProps}
							modalSchema={{
								...modalProps.modalSchema,
								type: 'danger',
								closeLabel: t('close'),
								submitLabel: t('submit')
							}}
						/>
					),
					titleSize: 'lg'
				}}
			/>
			{showViewButton && (
				<KbProtected {...viewDetailsPermission}>
					<KbCardActionButton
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
