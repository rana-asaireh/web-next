'use client';

import {ReactNode} from 'react';
import {Grid} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useSubmitAdminUserModal} from '@users/_lib/hooks/admin-users-list/use-submit-admin-user-modal';
import {IUseSubmitAdminUserModalReturn} from '@users/_lib/models/admin-users-list.interface';
import {AdminUserBaseFieldsForm} from './admin-user-base-fields-form';
import {AdminUserFormSkeleton} from './admin-user-form-skeleton';
import {DelegationToggle} from './delegation-toggle';
import {DelegationForm} from './delegation-form';
import {AdminUserSubmitErrorMessage} from './admin-user-submit-modal-error-message';

const SubmitAdminUserModal = ({
	opened,
	onClose,
	userId
}: {
	opened: boolean;
	onClose: () => void;
	userId?: string;
}): ReactNode => {
	const {
		methods,
		isDelegated,
		isSubmitting,
		isLoadingUserData,
		error,
		onSubmit,
		submitLabel,
		title,
		baseSchema,
		hiringManagerSchema,
		delegationSchema,
		delegationFormSchema,
		delegationRolesKey,
		isHiringManagerSelected
	}: IUseSubmitAdminUserModalReturn = useSubmitAdminUserModal({
		userId,
		onSuccess: onClose
	});

	const handleCloseModal = () => {
		methods.reset();
		onClose();
	};

	const handleSubmit = async () => {
		await onSubmit();
		// Only reset if there are no validation errors and no submission errors
		if (methods.formState.isValid) {
			methods.reset();
		}
	};

	return (
		<KbModal
			opened={opened}
			onSubmitClick={handleSubmit}
			isModalFooterDisabled={isSubmitting || isLoadingUserData}
			modalSchema={{
				title,
				submitLabel,
				closeIcon: true
			}}
			onCloseModal={handleCloseModal}
		>
			{isLoadingUserData ? (
				<AdminUserFormSkeleton />
			) : (
				<FormProvider {...methods}>
					<form onSubmit={onSubmit}>
						<Grid>
							<AdminUserBaseFieldsForm
								baseSchema={baseSchema}
								hiringManagerSchema={hiringManagerSchema}
								isHiringManagerSelected={isHiringManagerSelected}
							/>

							<DelegationToggle delegationSchema={delegationSchema} />

							<DelegationForm
								isDelegated={isDelegated}
								delegationFormSchema={delegationFormSchema}
								delegationRolesKey={delegationRolesKey}
							/>

							<AdminUserSubmitErrorMessage message={error?.message} />
						</Grid>
					</form>
				</FormProvider>
			)}
		</KbModal>
	);
};

export default SubmitAdminUserModal;
