import {useTranslations} from 'next-intl';
import {UserGroupForm} from './users-group-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useUserGroupForm} from '@users/_lib/hooks/users-group/use-users-group-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {ReactNode} from 'react';
import {
	getUserGroupModalSchema,
	getUsersGroupInputSchema
} from '@users/_lib/utils/users-group/users-group';
import {IUserGroupModalProps} from '@users/_lib/models/users-group/users-group.interface';
import {handleFormErrors} from '@bloovo/web-core/error';

export const UserGroupModal = ({
	modalState,
	queryString,
	onClose
}: IUserGroupModalProps): ReactNode => {
	const t = useTranslations();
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

	return (
		<KbModal
			allowedUserTypes={[]}
			modalSchema={modalSchema}
			opened={isUserGroupModalOpen}
			setOpened={onClose}
			onCloseModal={onClose}
			onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isLoading}
		>
			<UserGroupForm methods={methods} />
		</KbModal>
	);
};
