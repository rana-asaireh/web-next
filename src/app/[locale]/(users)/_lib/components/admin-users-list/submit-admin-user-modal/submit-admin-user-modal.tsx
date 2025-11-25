'use client';

import {ReactNode} from 'react';
import {Flex, Grid, Loader} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useUserModal} from '@users/_lib/hooks/users-list/use-user-modal';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUseSubmitAdminUserModalReturn} from '../../../models/users-list.interface';
import {AdminUserBaseFieldsForm} from './admin-user-base-fields-form';
import {ConvertInternalCandidateToAdmin} from './convert-internal-candidate-to-admin';
import {DelegationToggle} from './delegation-toggle';
import {DelegationForm} from './delegation-form';
import {AdminUserSubmitErrorMessage} from './admin-user-submit-modal-error-message';

const SubmitAdminUserModal = ({
	opened,
	onClose,
	userId,
	websiteSettings,
	isGrantedUsersListType
}: {
	opened: boolean;
	onClose: () => void;
	userId?: string;
	websiteSettings?: IWebsiteSettings;
	isGrantedUsersListType?: boolean;
}): ReactNode => {
	const userModalData: IUseSubmitAdminUserModalReturn = useUserModal({
		userId,
		websiteSettings,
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

							<DelegationToggle
								isGrantedUsersListType={isGrantedUsersListType}
							/>

							<DelegationForm
								isDelegated={isDelegated}
								isGrantedUsersListType={isGrantedUsersListType}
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
