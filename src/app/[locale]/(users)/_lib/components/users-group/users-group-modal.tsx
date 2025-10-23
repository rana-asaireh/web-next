import {useTranslations} from 'next-intl';
import {IUserGroupModalProps} from '@/app/[locale]/(users)/_lib/models/users-group.interface';
import {UserGroupForm} from './users-group-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useUserGroupForm} from '@/app/[locale]/(users)/_lib/components/users-group/hooks/use-users-group-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {ReactNode} from 'react';
import {
	getUserGroupModalSchema,
	getUsersGroupInputSchema
} from '@users/_lib/utils/users-group';
import {USERS_GROUP_PERMISSIONS} from '@settings/_lib/permissions/settings.users-group.permissions';
import {useCurrentUserContext} from '@/providers/current-user-provider';

export const UserGroupModal = ({
	modalState,
	queryString,
	onClose
}: IUserGroupModalProps): ReactNode => {
	const t = useTranslations('settings');
	const {userFullData} = useCurrentUserContext();
	const methods = useZodForm({
		inputSchema: getUsersGroupInputSchema({t})
	});
	const {userGroup, isOpen: isUserGroupModalOpen} = modalState;
	const modalSchema = getUserGroupModalSchema({
		isEditMode: !!userGroup?.name,
		t
	});
	const {onSubmit, isLoading} = useUserGroupForm({
		userGroup,
		queryString,
		methods,
		isUserGroupModalOpen,
		onClose
	});

	const {canCreateUserGroup, canEditUserGroup} = USERS_GROUP_PERMISSIONS;

	const allowedUserTypes = [
		...canCreateUserGroup({
			user: userFullData!
		}).allowedUserTypes!,
		...canEditUserGroup({
			user: userFullData!
		}).allowedUserTypes!
	];

	return (
		<KbModal
			allowedUserTypes={allowedUserTypes}
			modalSchema={modalSchema}
			opened={isUserGroupModalOpen}
			setOpened={onClose}
			onCloseModal={onClose}
			onSubmitClick={methods.handleSubmit(onSubmit)}
			isModalFooterDisabled={isLoading}
		>
			<UserGroupForm methods={methods} />
		</KbModal>
	);
};
