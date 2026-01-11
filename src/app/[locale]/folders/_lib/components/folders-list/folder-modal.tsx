'use client';

import React, {useEffect} from 'react';
import {Stack, TextInput} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useForm} from 'react-hook-form';
import {IKbModalSchema} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useFolderActions} from '@folders/_lib/hooks/folders-list/use-folder-actions';
import {IFolder} from '@folders/_lib/models/folders-list.interface';

interface IFolderModalState {
	isOpen: boolean;
	folder?: IFolder;
}

interface FolderModalProps {
	state: IFolderModalState;
	onClose: () => void;
}

interface FolderFormValues {
	name: string;
}

export const FolderModal = ({state, onClose}: FolderModalProps): React.ReactElement => {
	const t = useTranslations('folders');
	const {folder, isOpen} = state;
	const isEditMode = !!folder?._id;
	const {isLoading, triggerAndRevalidate} = useFolderActions();

	const {register, handleSubmit, reset, formState} = useForm<FolderFormValues>({
		defaultValues: {
			name: folder?.name || ''
		}
	});

	useEffect(() => {
		if (isOpen) {
			reset({
				name: folder?.name || ''
			});
		}
	}, [isOpen, folder, reset]);

	const onSubmit = async (values: FolderFormValues) => {
		await triggerAndRevalidate({
			actionType: isEditMode ? 'update' : 'create',
			id: folder?._id,
			payload: values,
			successMessageKey: isEditMode ? 'folder_updated_successfully' : 'folder_added_successfully',
			closeModal: onClose,
			originalData: isEditMode ? folder : undefined
		});
	};

	const modalSchema: IKbModalSchema = {
		title: t('folder'),
		size: 'md',
		type: 'submit',
		closeIcon: true,
		closeLabel: t('close'),
		submitLabel: isEditMode ? t('update') : t('create')
	};

	return (
		<KbModal
			allowedUserTypes={[]}
			modalSchema={modalSchema}
			opened={isOpen}
			setOpened={onClose}
			onCloseModal={onClose}
			onSubmitClick={handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isLoading}
		>
			<Stack gap="md">
				<TextInput
					{...register('name', {required: true})}
					label={t('folder_name')}
					placeholder={t('enter')}
					error={formState.errors.name ? t('validation_required') : undefined}
				/>
			</Stack>
		</KbModal>
	);
};
