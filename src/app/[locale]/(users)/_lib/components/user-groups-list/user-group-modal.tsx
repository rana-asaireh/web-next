import {useTranslations} from 'next-intl';
import {IUserGroupModalProps} from '@users/_lib/models/user-group.interface';
import {UserGroupForm} from './user-group-form';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {getUsersGroupInputSchema} from '@users/_lib/utils/users-group';
import {useUserGroupForm} from '@users/_lib/hooks/use-user-group-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {ReactNode} from 'react';

export const UserGroupModal = ({
	modalState,
	queryString,
	onClose
}: IUserGroupModalProps): ReactNode => {
	const t = useTranslations('settings');
	const methods = useZodForm({
		inputSchema: getUsersGroupInputSchema({t})
	});

	const {userGroup, isOpen: isUserGroupModalOpen} = modalState;

	const {onSubmit, modalSchema, isLoading} = useUserGroupForm({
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
			onSubmitClick={methods.handleSubmit(onSubmit)}
			isModalFooterDisabled={isLoading}
		>
			<UserGroupForm methods={methods} />
		</KbModal>
	);
};
