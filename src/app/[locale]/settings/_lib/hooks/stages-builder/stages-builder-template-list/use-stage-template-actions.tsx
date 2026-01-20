'use client';

import {FieldValues} from 'react-hook-form';
import {useRouter} from 'next/navigation';
import {useTranslations, useLocale} from 'next-intl';
import {kbFetch, showSuccessToast, getFieldTranslation} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {STAGES_TEMPLATE_APIS} from '@settings/_lib/constants/stages-builder/apis';
import {STAGES_BUILDER_ROUTES} from '@settings/_lib/constants/stages-builder/routes.constants';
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
	const {setErrors} = useError();
	const router = useRouter();
	const [isOpenTemplateModal, {open: openTemplateModal, close: closeTemplateModal}] = useDisclosure(false);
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
			default:
				return '';
		}
	};
	const stageTemplateActions = ({id}: {id?: string}): FormActionHandlers => ({
		create: async (payload: FieldValues) => {
			await kbFetch(STAGES_TEMPLATE_APIS.CREATE_Template, {
				method: 'POST',
				payload
			});
		},
		update: async (payload: FieldValues) => {
			await kbFetch(STAGES_TEMPLATE_APIS.UPDATE_Template(id!), {
				method: 'PUT',
				payload
			});
		},
		delete: async (payload: FieldValues) => {
			await kbFetch(STAGES_TEMPLATE_APIS.DELETE_Template(id!, false), {
				method: 'DELETE',
				payload
			});
		},
		restore: async (payload: FieldValues) => {
			await kbFetch(STAGES_TEMPLATE_APIS.DELETE_Template(id!, true), {
				method: 'DELETE',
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
			const actions = stageTemplateActions({id: payload._id});
			await actions[actionType](payload);
			showSuccessToast({
				message: getSuccessMessage({
					actionType,
					name: payload.name
				})
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [STAGES_TEMPLATE_APIS.GET_ALL_Templates],
				revalidate: true
			});
			resetForm?.();
			closeModal?.();
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	const handleCreateClick = (): void => {
		openTemplateModal();
	};
	const handleCloseModal = (): void => {
		closeTemplateModal();
	};
	const handleEditClick = (stage: IStageTemplate): void => {
		router.push(STAGES_BUILDER_ROUTES.STAGES_BUILDER_Template_UPDATE(stage._id));
	};
	const handleDeleteClick = async (params: {actionType: string; item: IKbListCardItem}): Promise<void> => {
		const {actionType, item} = params;
		const stageItem = item as IStageTemplate;
		const itemName = getFieldTranslation({locale, field: item}) || item.name || '';
		await submitStageTemplate({
			actionType: actionType as ISubmitStageTemplateArgs['actionType'],
			payload: {
				...stageItem,
				name: itemName
			}
		});
	};

	return {
		isOpenTemplateModal,
		submitStageTemplate,
		stageTemplateActions,
		handleCreateClick,
		handleCloseModal,
		handleDeleteClick,
		handleEditClick
	};
};
