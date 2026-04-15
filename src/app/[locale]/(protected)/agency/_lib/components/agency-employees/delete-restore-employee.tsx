import {KbCardActionButton} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {IconRotateClockwise, IconTrash} from '@tabler/icons-react';
import {Box, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import React from 'react';
import {IAgencyEmployee} from '@agency/_lib/models/agency-employee.interface';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {useDisclosure} from '@mantine/hooks';

export const DeleteRestoreEmployee = ({
	employee,
	onClickDeleteButton,
	isDeleteSubmitting,
	actionType
}: {
	employee: IAgencyEmployee;
	onClickDeleteButton: ({employee, actionType}: {employee: IAgencyEmployee; actionType: ActionType}) => Promise<void>;
	isDeleteSubmitting: boolean;
	actionType: ActionType;
}): React.ReactNode => {
	const [isDeleteModalOpened, {open: onOpenDeleteModal, close: onCloseDeleteModal}] = useDisclosure(false);
	const isRestoreAction = actionType === 'restore';
	const t = useTranslations('agency');
	const tCore = useTranslations('core');

	return (
		<>
			<KbCardActionButton
				color={isRestoreAction ? LAYOUT_COLORS.BLACK : LAYOUT_COLORS.DANGER_COLOR}
				icon={isRestoreAction ? IconRotateClockwise : IconTrash}
				onClick={onOpenDeleteModal}
			/>

			<KbModal
				modalSchema={{
					title: tCore(isRestoreAction ? 'restore' : 'delete'),
					type: 'danger',
					closeLabel: tCore('close')
				}}
				isModalFooterDisabled={isDeleteSubmitting}
				opened={isDeleteModalOpened}
				onSubmitClick={async () => {
					await onClickDeleteButton({employee, actionType});
					onCloseDeleteModal();
				}}
				onCloseModal={onCloseDeleteModal}
			>
				<Box>
					<Text className="break-word">
						{t(isRestoreAction ? 'restore_employee_content' : 'delete_employee_content')}
					</Text>
				</Box>
			</KbModal>
		</>
	);
};
