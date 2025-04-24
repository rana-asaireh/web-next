import JbCardActionButton from '@/core/ui/components/jb-card-action-button/jb-card-action-button';
import JbModal from '@/core/ui/components/jb-modal/jb-modal';
import {Flex, Text} from '@mantine/core';
import {
	IconPencilMinus,
	IconRotateClockwise,
	IconSend2,
	IconTrash
} from '@tabler/icons-react';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {IEmployee} from '@users/_lib/models/employee.interface';
import {useTranslations} from 'next-intl';
import useEmployeeActions from '@users/_lib/hooks/use-employee-actions';
import {DELETE_MODAL_TYPES, USER_TYPE} from '@/core/constants/general';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {getEmployeeDeleteModalTitle} from '@users/_lib/utils/employee';

const EmployeeActions = ({
	employee,
	queryString
}: {
	employee: IEmployee;
	queryString?: string;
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
	} = useEmployeeActions({employee, queryString, t});
	const {deleted, confirmed} = employee;
	const isDeleteAction = modalAction === DELETE_MODAL_TYPES.DELETE;
	const deleteModalTitle = getEmployeeDeleteModalTitle({
		isDeleteAction,
		t
	});
	const isEmployeeDeleted = deleted;
	const isEmployeeConfirmed = confirmed;
	const allowedUserTypes = [USER_TYPE.EMPLOYER, USER_TYPE.ADMIN];

	return (
		<Flex gap="sm" justify="flex-end" w={118}>
			{!isEmployeeConfirmed && !isEmployeeDeleted && (
				<JbCardActionButton
					color={LAYOUT_COLORS.HEADING}
					icon={IconSend2}
					permissions={[
						USER_PERMISSIONS.VIEW_EMPLOYEES,
						USER_PERMISSIONS.DELETE_RESTORE_EMPLOYEES
					]}
					allowedUserTypes={allowedUserTypes}
					onClick={handleResendActivationOpen}
				/>
			)}
			{!isEmployeeDeleted && (
				<JbCardActionButton
					color={LAYOUT_COLORS.HEADING}
					icon={IconPencilMinus}
					permissions={[
						USER_PERMISSIONS.VIEW_EMPLOYEES,
						USER_PERMISSIONS.EDIT_EMPLOYEES
					]}
					allowedUserTypes={allowedUserTypes}
					onClick={handleEdit}
				/>
			)}
			{!isEmployeeDeleted && (
				<JbCardActionButton
					color={LAYOUT_COLORS.DANGER_COLOR}
					icon={IconTrash}
					permissions={[
						USER_PERMISSIONS.VIEW_EMPLOYEES,
						USER_PERMISSIONS.DELETE_RESTORE_EMPLOYEES
					]}
					allowedUserTypes={allowedUserTypes}
					onClick={handleDelete}
				/>
			)}
			{isEmployeeDeleted && (
				<JbCardActionButton
					color={LAYOUT_COLORS.HEADING}
					icon={IconRotateClockwise}
					permissions={[
						USER_PERMISSIONS.VIEW_EMPLOYEES,
						USER_PERMISSIONS.DELETE_RESTORE_EMPLOYEES
					]}
					allowedUserTypes={allowedUserTypes}
					onClick={handleRestore}
				/>
			)}
			<JbModal
				modalSchema={{
					size: 'sm',
					growSubmitButtons: true,
					title: deleteModalTitle,
					type: isDeleteAction ? 'danger' : 'submit'
				}}
				isModalFooterDisabled={loading}
				opened={isModalOpen}
				setOpened={handleModalClose}
				onSubmitClick={handleModalSubmit}
			>
				<Text>
					{isDeleteAction
						? t('delete_employee_confirmation')
						: t('restore_employee_confirmation')}
				</Text>
			</JbModal>
			<JbModal
				modalSchema={{
					size: 'sm',
					growSubmitButtons: true,
					title: t('resend_activation')
				}}
				isModalFooterDisabled={loading}
				opened={isResendActivationModalOpen}
				setOpened={handleResendActivationClose}
				onSubmitClick={handleResendEmployeeActivation}
			>
				<Text>{t('resend_activation_message')}</Text>
			</JbModal>
		</Flex>
	);
};

export default EmployeeActions;
