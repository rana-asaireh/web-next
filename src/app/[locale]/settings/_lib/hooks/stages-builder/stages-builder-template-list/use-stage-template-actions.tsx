'use client';

import {useState} from 'react';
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

export const useStageTemplateActions = (): IUseStageTemplateActionsReturn => {
	const t = useTranslations('stages_builder');
	const locale = useLocale();
	const {setErrors, resetErrors} = useError();
	const router = useRouter();
	const [isOpenCreateModal, {open: openCreateModal, close: closeCreateModal}] = useDisclosure(false);
	const [isOpenCopyModal, {open: openCopyModal, close: closeCopyModal}] = useDisclosure(false);
	const [isLoadingSubmitStageTemplate, setIsLoadingSubmitStageTemplate] = useState(false);

	const successMessageMap: Partial<Record<ISubmitStageTemplateArgs['actionType'], (name: string) => string>> = {
		create: (name) => t('template_created_msg', {name}),
		update: (name) => t('template_updated_msg', {name}),
		delete: (name) => t('template_delete_successfully', {name}),
		restore: (name) => t('template_restore_successfully', {name}),
		copy: (name) => t('copied_successfully', {name})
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
			setIsLoadingSubmitStageTemplate(true);
			resetErrors();
			const actions = stageTemplateActions({id: payload.stage_template_id});
			await actions[actionType](payload);
			const successMessage = successMessageMap[actionType]?.(payload.name);
			if (successMessage) {
				showSuccessToast({
					message: successMessage
				});
			}
			await revalidateByBaseApiKeys({
				keysToRevalidate: [STAGES_TEMPLATE_APIS.GET_ALL_TEMPLATES]
			});
			resetForm?.();
			closeModal?.();
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsLoadingSubmitStageTemplate(false);
		}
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
				stage_template_id: stageItem._id,
				name: itemName
			}
		});
	};

	return {
		isLoadingSubmitStageTemplate,
		isOpenCreateModal,
		isOpenCopyModal,
		submitStageTemplate,
		stageTemplateActions,
		openCreateModal,
		closeCreateModal,
		openCopyModal,
		closeCopyModal,
		handleDeleteClick,
		handleEditClick
	};
};
