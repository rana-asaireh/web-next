import {Flex, Text} from '@mantine/core';
import {
	IconPencilMinus,
	IconRotateClockwise,
	IconSend2,
	IconTrash
} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IEmployee} from '@users/_lib/models/employee.interface';
import {useTranslations} from 'next-intl';
import useEmployeeActions from '@users/_lib/hooks/use-employee-actions';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {getEmployeeDeleteModalTitle} from '@users/_lib/utils/employee';
import {USER_TYPE} from '@users/_lib/models/user.enum';
import {KbCardActionButton, KbModal} from '@bloovo/web-core/ui';
import {DELETE_MODAL_TYPES} from '@bloovo/web-core/constants';
import KbProtectedButton from '@core-adapter/_lib/components/kb-protected-button/kb-protected-button';

const EmployeeActions = ({
	employee,
	isCurrentLoggedUser
}: {
	employee: IEmployee;
	isCurrentLoggedUser?: boolean;
}): React.ReactNode => {
	const t = useTranslations('employee');
	const {
		handleEdit,
		handleDelete,
		handleRestore,
		handleModalClose,
		handleModalSubmit,
		handleResendActivationClose,
		handleResendActivationOpen,
		handleResendEmployeeActivation,
		isResendActivationModalOpen,
		isModalOpen,
		modalAction,
		loading
	} = useEmployeeActions({employee, isCurrentLoggedUser, t});
	const {deleted, confirmed} = employee;
	const isDeleteAction = modalAction === DELETE_MODAL_TYPES.DELETE;
	const deleteModalTitle = getEmployeeDeleteModalTitle({
		isDeleteAction,
		t
	});
	const isEmployeeDeleted = deleted;
	const isEmployeeConfirmed = confirmed;
	const allowedUserTypes = [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN];
	const VIEW_AND_DELETE_EMPLOYEES = [
		USER_PERMISSIONS.DELETE_RESTORE_EMPLOYEES
	];

	return (
		<Flex gap="sm" justify="flex-end" w={118}>
			{!isEmployeeConfirmed && !isEmployeeDeleted && (
				<KbProtectedButton
					requiredPermissions={[USER_PERMISSIONS.ADD_EMPLOYEES]}
					allowedUserTypes={allowedUserTypes}
				>
					<KbCardActionButton
						color={LAYOUT_COLORS.HEADING}
						icon={IconSend2}
						onClick={handleResendActivationOpen}
					/>
				</KbProtectedButton>
			)}
			{!isEmployeeDeleted && (
				<KbProtectedButton
					requiredPermissions={[USER_PERMISSIONS.EDIT_EMPLOYEES]}
					allowedUserTypes={allowedUserTypes}
				>
					<KbCardActionButton
						color={LAYOUT_COLORS.HEADING}
						icon={IconPencilMinus}
						onClick={handleEdit}
					/>
				</KbProtectedButton>
			)}
			{!isEmployeeDeleted && (
				<KbProtectedButton
					requiredPermissions={VIEW_AND_DELETE_EMPLOYEES}
					allowedUserTypes={allowedUserTypes}
				>
					<KbCardActionButton
						color={LAYOUT_COLORS.DANGER_COLOR}
						icon={IconTrash}
						onClick={handleDelete}
					/>
				</KbProtectedButton>
			)}
			{isEmployeeDeleted && (
				<KbProtectedButton
					requiredPermissions={VIEW_AND_DELETE_EMPLOYEES}
					allowedUserTypes={allowedUserTypes}
				>
					<KbCardActionButton
						color={LAYOUT_COLORS.HEADING}
						icon={IconRotateClockwise}
						onClick={handleRestore}
					/>
				</KbProtectedButton>
			)}
			<KbModal
				modalSchema={{
					size: 'sm',
					growSubmitButtons: true,
					title: deleteModalTitle,
					type: isDeleteAction ? 'danger' : 'submit'
				}}
				isModalFooterDisabled={loading}
				opened={isModalOpen}
				setOpened={handleModalClose}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
				onSubmitClick={handleModalSubmit}
			>
				<Text>
					{isDeleteAction
						? t('delete_employee_confirmation')
						: t('restore_employee_confirmation')}
				</Text>
			</KbModal>
			<KbModal
				modalSchema={{
					size: 'sm',
					growSubmitButtons: true,
					title: t('resend_activation')
				}}
				isModalFooterDisabled={loading}
				opened={isResendActivationModalOpen}
				setOpened={handleResendActivationClose}
				onSubmitClick={handleResendEmployeeActivation}
				allowedUserTypes={[USER_TYPE.EMPLOYER, USER_TYPE.ADMIN]}
			>
				<Text>{t('resend_activation_message')}</Text>
			</KbModal>
		</Flex>
	);
};

export default EmployeeActions;
