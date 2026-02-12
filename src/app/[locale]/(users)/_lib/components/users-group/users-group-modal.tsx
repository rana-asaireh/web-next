import {useLocale, useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useUserGroupForm} from '@users/_lib/hooks/users-group/use-users-group-form';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {ReactNode} from 'react';
import {getUserGroupModalSchema, getUsersGroupInputSchema} from '@users/_lib/utils/users-group/users-group';
import {IUserGroupModalProps} from '@users/_lib/models/users-group/users-group.interface';
import {handleFormErrors} from '@bloovo/web-core/error';
import {FormProvider} from 'react-hook-form';
import {Grid} from '@mantine/core';
import {KbInputsRenderer} from '@bloovo/web-core/ui';

export const UserGroupModal = ({modalState, queryString, onClose}: IUserGroupModalProps): ReactNode => {
	const t = useTranslations();
	const locale = useLocale();
	const userGroupsSchema = getUsersGroupInputSchema({
		t,
		locale
	});
	const methods = useZodForm({
		inputSchema: userGroupsSchema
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
			modalSchema={modalSchema}
			opened={isUserGroupModalOpen}
			onCloseModal={onClose}
			onSubmitClick={methods.handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isLoading}
		>
			<FormProvider {...methods}>
				<form onSubmit={methods.handleSubmit(onSubmit, handleFormErrors)}>
					<Grid gutter="sm" w="100%">
						{userGroupsSchema?.map((schema) => (
							<Grid.Col key={schema.name}>
								<KbInputsRenderer inputSchema={schema} />
							</Grid.Col>
						))}
					</Grid>
				</form>
			</FormProvider>
		</KbModal>
	);
};
