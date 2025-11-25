'use client';

import {ReactNode} from 'react';
import {Flex, Grid, Loader} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useUserModal} from '@users/_lib/hooks/users-list/use-user-modal';
import {IUseSubmitAdminUserModalReturn} from '@/app/[locale]/(users)/_lib/models/admin-users-list.interface';
import {AdminUserBaseFieldsForm} from './admin-user-base-fields-form';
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
		title
	} = userModalData;

	return (
		<KbModal
			allowedUserTypes={[]}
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
				<Flex justify="center" align="center" mih={200}>
					<Loader color="primary" size="lg" />
				</Flex>
			) : (
				<FormProvider {...methods}>
					<form onSubmit={onSubmit}>
						<Grid>
							<AdminUserBaseFieldsForm />

							<ConvertInternalCandidateToAdmin />

							<DelegationToggle />

							<DelegationForm isDelegated={isDelegated} />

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
