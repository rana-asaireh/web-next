import {useState, useCallback} from 'react';
import {useRouter} from 'next/navigation';
import {EMPLOYEES_SETTINGS_ROUTES} from '@settings/_lib/constants/constants';
import {
	IEmployee,
	IUseEmployeeActions
} from '@/app/[locale]/(users)/_lib/models/employee.interface';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {EMPLOYEES_APIS} from '../constants/apis';
import {revalidateEmployeesListAfterDelete} from '../utils/employee';
import {showSuccessToast} from '@/core/utils/notifications';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {DELETE_MODAL_TYPES} from '@/core/constants/general';
import {useDisclosure} from '@mantine/hooks';

const useEmployeeActions = ({
	employee,
	queryString,
	t
}: {
	employee: IEmployee;
	queryString?: string;
	t: ITranslateFunction;
}): IUseEmployeeActions => {
	const router = useRouter();
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [opened, {open, close}] = useDisclosure(false);
	const [modalAction, setModalAction] = useState<
		DELETE_MODAL_TYPES.DELETE | DELETE_MODAL_TYPES.RESTORE | null
	>(null);
	const [loading, setLoading] = useState(false);

	const handleEdit = useCallback(() => {
		router.push(
			EMPLOYEES_SETTINGS_ROUTES.EDIT_EMPLOYEE.replace(
				'[employeeId]',
				employee._id
			)
		);
	}, [router, employee]);

	const handleDelete = useCallback(() => {
		setModalAction(DELETE_MODAL_TYPES.DELETE);
		setIsModalOpen(true);
	}, []);

	const handleRestore = useCallback(() => {
		setModalAction(DELETE_MODAL_TYPES.RESTORE);
		setIsModalOpen(true);
	}, []);

	const handleModalClose = useCallback(() => {
		setIsModalOpen(false);
	}, []);

	const deleteRestoreEmployee = useCallback(
		async ({isRestore = false}: {isRestore?: boolean}) => {
			setLoading(true);
			try {
				await jbFetch<IEmployee>(
					`${EMPLOYEES_APIS.DELETE_RESTORE_EMPLOYEE.replace(
						'{id}',
						employee?._id as string
					)}?restore=${isRestore}`,
					{method: 'DELETE'}
				);
				await revalidateEmployeesListAfterDelete({queryString});
				showSuccessToast({
					message: isRestore
						? t('employee_restored')
						: t('employee_deleted')
				});
				handleModalClose();
			} finally {
				setLoading(false);
			}
		},
		[employee, handleModalClose]
	);

	const handleModalSubmit = useCallback(() => {
		if (modalAction === DELETE_MODAL_TYPES.DELETE)
			deleteRestoreEmployee({});
		else if (modalAction === DELETE_MODAL_TYPES.RESTORE)
			deleteRestoreEmployee({isRestore: true});
		close(); // Close resend activation modal after submission
	}, [modalAction, deleteRestoreEmployee]);

	const handleResendEmployeeActivation = async () => {
		setLoading(true);
		try {
			await jbFetch(
				`${EMPLOYEES_APIS.RESEND_EMPLOYEE_ACTIVATION.replace(
					'{id}',
					employee?._id as string
				)}`,
				{method: 'POST'}
			);
			await revalidateEmployeesListAfterDelete({queryString});
			showSuccessToast({
				title: t('resend_activation_success'),
				message: t('resend_activation_success_message')
			});
			close();
		} finally {
			setLoading(false);
		}
	};

	return {
		handleEdit,
		handleDelete,
		handleRestore,
		handleModalClose,
		handleModalSubmit,
		handleResendActivationOpen: open,
		handleResendActivationClose: close,
		handleResendEmployeeActivation,
		isModalOpen,
		modalAction,
		loading,
		isResendActivationModalOpen: opened
	};
};

export default useEmployeeActions;
