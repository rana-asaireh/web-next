'use client';

import {ReactNode} from 'react';
import {Grid} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useUserModal} from '@users/_lib/hooks/users-list/use-user-modal';
import {IUseSubmitAdminUserModalReturn} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';
import {AdminUserBaseFieldsForm} from './admin-user-base-fields-form';
import {AdminUserFormSkeleton} from './admin-user-form-skeleton';
import {ConvertInternalCandidateToAdmin} from './convert-internal-candidate-to-admin';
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
	const userModalData: IUseSubmitAdminUserModalReturn = useUserModal({
		userId,
		onSuccess: onClose
	});

	const {
		methods,
		isDelegated,
		isSubmitting,
		isLoadingUserData,
		error,
		onSubmit,
		submitLabel,
		title,
		delegationFormSchema,
		delegationRolesKey
	} = userModalData;

	return (
		<KbModal
			opened={opened}
			setOpened={onClose}
			onSubmitClick={onSubmit}
			isModalFooterDisabled={isSubmitting || isLoadingUserData}
			modalSchema={{
				title,
				submitLabel,
				closeIcon: true
			}}
			onCloseModal={onClose}
		>
			{isLoadingUserData ? (
				<AdminUserFormSkeleton />
			) : (
				<FormProvider {...methods}>
					<form onSubmit={onSubmit}>
						<Grid>
							<AdminUserBaseFieldsForm />

							<ConvertInternalCandidateToAdmin />

							<DelegationToggle />

							<DelegationForm
								isDelegated={isDelegated}
								delegationFormSchema={delegationFormSchema}
								delegationRolesKey={delegationRolesKey}
							/>

							<AdminUserSubmitErrorMessage
								message={error?.message}
							/>
						</Grid>
					</form>
				</FormProvider>
			)}
		</KbModal>
	);
};

export default SubmitAdminUserModal;
