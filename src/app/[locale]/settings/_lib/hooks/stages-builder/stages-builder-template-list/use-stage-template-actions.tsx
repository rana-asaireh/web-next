'use client';

import {FieldValues} from 'react-hook-form';
import {useRouter} from 'next/navigation';
import {useTranslations, useLocale} from 'next-intl';
import {kbFetch, showSuccessToast, getFieldTranslation} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {STAGES_TEMPLATE_APIS} from '@settings/_lib/constants/api';
import {STAGES_BUILDER_ROUTES} from '@settings/_lib/constants/routes.constants';
import {
	IStageTemplate,
	ISubmitStageTemplateArgs,
	IUseStageTemplateActionsReturn
} from '@settings/_lib/models/stages-builder/stage.interface';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {useDisclosure} from '@mantine/hooks';
import {useState} from 'react';

export const useStageTemplateActions = (): IUseStageTemplateActionsReturn => {
	const t = useTranslations('stages_builder');
	const locale = useLocale();
	const {setErrors, resetErrors} = useError();
	const router = useRouter();
	const [selectedTemplate, setSelectedTemplate] = useState<IStageTemplate | undefined>(undefined);
	const [isOpenTemplateModal, {open: openTemplateModal, close: closeTemplateModal}] = useDisclosure(false);
	const [selectedTemplateForCopy, setSelectedTemplateForCopy] = useState<IStageTemplate | undefined>(undefined);
	const [isOpenCopyModal, {open: openCopyModal, close: closeCopyModal}] = useDisclosure(false);
	const getSuccessMessage = ({
		actionType,
		name
	}: {
		actionType: ISubmitStageTemplateArgs['actionType'];
		name: string;
	}): string => {
		switch (actionType) {
			case 'create':
				return t('added_successfully', {name});
			case 'delete':
				return t('deleted_successfully', {name});
			case 'restore':
				return t('restored_successfully', {name});
			case 'copy':
				return t('copied_successfully', {name});
			default:
				return '';
		}
	};
	const stageTemplateActions = ({
		id
	}: {
		id?: string;
	}): FormActionHandlers & {
		copy: (payload: FieldValues) => Promise<void>;
	} => ({
		create: async (payload: FieldValues) => {
			await kbFetch(STAGES_TEMPLATE_APIS.CREATE_TEMPLATE, {
				method: 'POST',
				payload
			});
		},
		update: async (payload: FieldValues) => {
			await kbFetch(STAGES_TEMPLATE_APIS.UPDATE_TEMPLATE(id!), {
				method: 'PUT',
				payload
			});
		},
		delete: async (payload: FieldValues) => {
			await kbFetch(STAGES_TEMPLATE_APIS.DELETE_TEMPLATE(id!, false), {
				method: 'DELETE',
				payload
			});
		},
		restore: async (payload: FieldValues) => {
			await kbFetch(STAGES_TEMPLATE_APIS.DELETE_TEMPLATE(id!, true), {
				method: 'DELETE',
				payload
			});
		},
		copy: async (payload: FieldValues) => {
			await kbFetch(STAGES_TEMPLATE_APIS.COPY_TEMPLATE, {
				method: 'POST',
				payload
			});
		}
	});
	const submitStageTemplate = async ({
		actionType,
		payload,
		closeModal,
		resetForm
	}: ISubmitStageTemplateArgs): Promise<void> => {
		try {
			resetErrors();
			const actions = stageTemplateActions({id: payload._id});
			await actions[actionType](payload);
			showSuccessToast({
				message: getSuccessMessage({
					actionType,
					name: payload.name
				})
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [STAGES_TEMPLATE_APIS.GET_ALL_TEMPLATES]
			});
			resetForm?.();
			closeModal?.();
		} catch (error) {
			setErrors(error as Errors);
		}
	};
	const handleCreateClick = (): void => {
		setSelectedTemplate(undefined);
		openTemplateModal();
	};
	const handleCopyClick = (template: IStageTemplate): void => {
		setSelectedTemplateForCopy(template);
		openCopyModal();
	};
	const handleCloseModal = (): void => {
		closeTemplateModal();
		setSelectedTemplate(undefined);
	};
	const handleCloseCopyModal = (): void => {
		closeCopyModal();
		setSelectedTemplateForCopy(undefined);
	};
	const handleEditClick = (stage: IStageTemplate): void => {
		router.push(STAGES_BUILDER_ROUTES.STAGES_BUILDER_TEMPLATE_UPDATE(stage._id));
	};
	const handleDeleteClick = async (params: {actionType: string; item: IKbListCardItem}): Promise<void> => {
		const {actionType, item: stageItem} = params;
		const itemName = getFieldTranslation({locale, field: stageItem}) || stageItem.name || '';
		await submitStageTemplate({
			actionType: actionType as ISubmitStageTemplateArgs['actionType'],
			payload: {
				_id: stageItem._id,
				name: itemName
			}
		});
	};

	return {
		isOpenTemplateModal,
		selectedTemplate,
		isOpenCopyModal,
		selectedTemplateForCopy,
		submitStageTemplate,
		stageTemplateActions,
		handleCreateClick,
		handleCloseModal,
		handleCloseCopyModal,
		handleDeleteClick,
		handleEditClick,
		handleCopyClick
	};
};
