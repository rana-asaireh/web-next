'use client';

import {ReactNode} from 'react';
import {Flex, Grid, Loader} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useUserModal} from '@users/_lib/hooks/users-list/use-user-modal';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUseUserModalReturn} from '../../../models/users-list.interface';
import {AdminUserBaseFieldsForm} from './admin-user-base-fields-form';
import {ConvertInternalCandidateToAdmin} from './convert-internal-candidate-to-admin';
import {DelegationToggle} from './delegation-toggle';
import {DelegationForm} from './delegation-form';
import {ErrorMessage} from './error-message';

const UserModal = ({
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
	const t = useTranslations('users_list');
	const isEditMode = !!userId;

	const userModalData: IUseUserModalReturn = useUserModal({
		userId,
		websiteSettings,
		onSuccess: onClose
	});

	const {
		methods,
		delegationSchema,
		delegationFormSchema,
		isDelegated,
		isInternalCandidate,
		isSubmitting,
		isLoadingUserData,
		error,
		onSubmit
	} = userModalData;
	const title = isEditMode ? t('update_user_details') : t('create_new_user');
	const submitLabel = isEditMode
		? t('update_button_label')
		: t('create_button_label');

	return (
		<KbModal
			allowedUserTypes={[]}
			opened={opened}
			setOpened={onClose}
			onSubmitClick={onSubmit}
			isModalFooterDisabled={isSubmitting || isLoadingUserData}
			modalSchema={{
				title,
				type: 'submit',
				submitLabel,
				closeLabel: t('close_button_label'),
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
							<AdminUserBaseFieldsForm
								userId={userId}
								websiteSettings={websiteSettings}
								onSuccess={onClose}
							/>

							<ConvertInternalCandidateToAdmin
								isInternalCandidate={isInternalCandidate}
							/>

							<DelegationToggle
								isGrantedUsersListType={isGrantedUsersListType}
								delegationSchema={delegationSchema}
							/>

							<DelegationForm
								isDelegated={isDelegated}
								isGrantedUsersListType={isGrantedUsersListType}
								delegationFormSchema={delegationFormSchema}
							/>

							<ErrorMessage message={error?.message} />
						</Grid>
					</form>
				</FormProvider>
			)}
		</KbModal>
	);
};

export default UserModal;
