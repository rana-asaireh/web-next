'use client';

import {ReactNode} from 'react';
import {Grid} from '@mantine/core';
import {FormProvider} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useUserModal} from '@users/_lib/hooks/users-list/use-user-modal';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {IUseUserModalReturn} from '@/app/[locale]/settings/_lib/models/settings.users.interface';
import {BaseFields} from './base-fields';
import {ConvertInternalCandidate} from './convert-internal-candidate';
import {HiringManagerToggles} from './hiring-manager-toggles';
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
	const t = useTranslations('settings_users_list');
	const isEditMode = !!userId;

	const {
		methods,
		baseSchema,
		hiringManagerSchema,
		convertToAdminSchema,
		delegationSchema,
		delegationFormSchema,
		isDelegated,
		isHiringManagerSelected,
		isInternalCandidate,
		isSubmitting,
		error,
		onSubmit
	}: IUseUserModalReturn = useUserModal({
		userId,
		websiteSettings,
		onSuccess: onClose
	});

	const title = isEditMode ? t('update_user_details') : t('create_new_user');

	return (
		<KbModal
			allowedUserTypes={[]}
			opened={opened}
			setOpened={onClose}
			onSubmitClick={onSubmit}
			isModalFooterDisabled={isSubmitting}
			modalSchema={{
				title,
				type: 'submit',
				submitLabel: t('create_button_label'),
				closeLabel: t('close_button_label'),
				closeIcon: true
			}}
			onCloseModal={onClose}
		>
			<FormProvider {...methods}>
				<form onSubmit={onSubmit}>
					<Grid>
						<BaseFields baseSchema={baseSchema} />

						<ConvertInternalCandidate
							isInternalCandidate={isInternalCandidate}
							convertToAdminSchema={convertToAdminSchema}
						/>

						<HiringManagerToggles
							isHiringManagerSelected={isHiringManagerSelected}
							hiringManagerSchema={hiringManagerSchema}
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
		</KbModal>
	);
};

export default UserModal;
