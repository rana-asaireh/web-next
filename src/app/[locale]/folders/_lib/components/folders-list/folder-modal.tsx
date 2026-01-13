'use client';

import React, {useEffect, useMemo} from 'react';
import {Stack} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {FormProvider} from 'react-hook-form';
import {IKbModalSchema, KbInputsRenderer, InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {handleFormErrors} from '@bloovo/web-core/error';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useFolderActions} from '@folders/_lib/components/folders-list/hooks/use-folder-actions';
import {IFolderModalProps, IFolderFormValues} from '@folders/_lib/models/folders-list.interface';

export const FolderModal = ({state, onClose}: IFolderModalProps): React.ReactElement => {
	const t = useTranslations('folders');
	const {folder, isOpen} = state;
	const isEditMode = !!folder?._id;
	const {isLoading, submitFolderFun} = useFolderActions();

	const inputSchema: InputSchema[] = useMemo(
		() => [
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'name',
				label: t('folder_name'),
				placeholder: t('enter'),
				validations: [
					{
						rule: 'required'
					}
				]
			}
		],
		[t]
	);

	const methods = useZodForm<IFolderFormValues>({
		inputSchema,
		defaultValues: {
			name: folder?.name || ''
		}
	});

	const {handleSubmit, reset, formState} = methods;

	useEffect(() => {
		if (isOpen) {
			reset({
				name: folder?.name || ''
			});
		}
	}, [isOpen, folder, reset]);

	const onSubmit = async (values: IFolderFormValues) => {
		if (isSubmitDisabled) {
			return;
		}
		await submitFolderFun({
			actionType: isEditMode ? 'update' : 'create',
			id: folder?._id,
			payload: values,
			successMessageKey: isEditMode ? 'folder_updated_successfully' : 'folder_added_successfully',
			closeModal: onClose,
			resetForm: reset,
			folder
		});
	};

	const isSubmitDisabled = isEditMode && !formState.isDirty;

	const modalSchema: IKbModalSchema = {
		title: t('folder'),
		type: 'submit',
		closeIcon: true,
		closeLabel: t('close'),
		submitLabel: isEditMode ? t('update') : t('create'),
		disabled: isSubmitDisabled
	};

	return (
		<KbModal
			allowedUserTypes={[]}
			modalSchema={modalSchema}
			opened={isOpen}
			onCloseModal={onClose}
			onSubmitClick={handleSubmit(onSubmit, handleFormErrors)}
			isModalFooterDisabled={isLoading}
		>
			<FormProvider {...methods}>
				<Stack gap="md">
					<KbInputsRenderer inputSchema={inputSchema[0]} />
				</Stack>
			</FormProvider>
		</KbModal>
	);
};
