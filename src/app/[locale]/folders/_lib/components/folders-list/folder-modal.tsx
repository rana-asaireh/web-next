'use client';

import React, {useEffect} from 'react';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {KbInputsRenderer} from '@bloovo/web-core/ui';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useFolderActions} from '@folders/_lib/hooks/folders-list/use-folder-actions';
import {IFolderModalProps, IFolderFormValues} from '@folders/_lib/models/folder.interface';
import {getFolderInputSchema, getFolderModalSchema} from '@folders/_lib/constants/folder.schema';

export const FolderModal = ({
	folder,
	isOpen,
	modalTitle,
	submitLabel,
	onClose
}: IFolderModalProps): React.ReactElement => {
	const t = useTranslations('folders');
	const isEditMode = !!folder?._id;
	const {isLoading, submitFolder} = useFolderActions();
	const inputSchema = getFolderInputSchema({t});
	const methods = useZodForm<IFolderFormValues>({
		inputSchema: [inputSchema],
		defaultValues: {
			name: folder?.name ?? ''
		}
	});
	const {handleSubmit, reset} = methods;

	useEffect(() => {
		if (isOpen) {
			reset({
				name: folder?.name ?? ''
			});
		}
	}, [isOpen, folder, reset]);
	const onSubmit = async (values: IFolderFormValues) => {
		await submitFolder({
			actionType: isEditMode ? 'update' : 'create',
			payload: {
				...values,
				_id: folder?._id
			},
			message: isEditMode
				? t('folder_updated_successfully', values?.name ? {name: String(values.name)} : {})
				: t('folder_added_successfully', values?.name ? {name: String(values.name)} : {}),
			closeModal: onClose,
			resetForm: reset,
			folder
		});
	};
	const modalSchema = getFolderModalSchema({t, modalTitle, submitLabel});

	return (
		<KbModal
			modalSchema={modalSchema}
			opened={isOpen}
			onCloseModal={onClose}
			onSubmitClick={handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isLoading}
		>
			<FormProvider {...methods}>
				<form onSubmit={handleSubmit(onSubmit, handleFormErrors)}>
					<KbInputsRenderer inputSchema={inputSchema} />
				</form>
			</FormProvider>
		</KbModal>
	);
};
