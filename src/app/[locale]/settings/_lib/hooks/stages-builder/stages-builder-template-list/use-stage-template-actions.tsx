'use client';

import {useState} from 'react';
import {FieldValues} from 'react-hook-form';
import {useRouter} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {STAGES_TEMPLATE_APIS} from '@settings/_lib/constants/stages-builder/apis';
import {STAGES_BUILDER_ROUTES} from '@settings/_lib/constants/stages-builder/routes.constants';
import {IStageTemplate} from '@settings/_lib/models/stages-builder/stage.interface';

export const useStageTemplateActions = (): {
	isLoading: boolean;
	stageActions: ({id}: {id?: string}) => FormActionHandlers;
	// card actions
	handleEdit: (stage: IStageTemplate) => void;
	handleDeleteOrRestore: (stage: IStageTemplate, actionType: 'delete' | 'restore') => Promise<void>;
	// modal actions
	modalState: {
		isOpen: boolean;
		template?: IStageTemplate;
	};
	handleCreateClick: () => void;
	handleCloseModal: () => void;
} => {
	/* ----------------------------------
	 * state
	 * ---------------------------------- */
	const [isLoading, setIsLoading] = useState(false);
	const [modalState, setModalState] = useState<{
		isOpen: boolean;
		template?: IStageTemplate;
	}>({isOpen: false});

	const router = useRouter();
	const t = useTranslations('stages_builder');
	const {setErrors} = useError();

	/* ----------------------------------
	 * CRUD actions (forms)
	 * ---------------------------------- */
	const stageActions = ({id}: {id?: string}): FormActionHandlers => ({
		create: async (payload: FieldValues) => {
			await kbFetch(STAGES_TEMPLATE_APIS.CREATE_Template, {
				method: 'POST',
				payload
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [STAGES_TEMPLATE_APIS.GET_ALL_Templates],
				revalidate: true
			});
		},

		update: async (payload: FieldValues) => {
			await kbFetch(STAGES_TEMPLATE_APIS.UPDATE_Template(id!), {
				method: 'PUT',
				payload
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [STAGES_TEMPLATE_APIS.GET_ALL_Templates],
				revalidate: true
			});
		},

		delete: async () => {
			await kbFetch(STAGES_TEMPLATE_APIS.DELETE_Template(id!, false), {
				method: 'DELETE'
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [STAGES_TEMPLATE_APIS.GET_ALL_Templates],
				revalidate: true
			});
		},

		restore: async () => {
			await kbFetch(STAGES_TEMPLATE_APIS.DELETE_Template(id!, true), {
				method: 'DELETE'
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [STAGES_TEMPLATE_APIS.GET_ALL_Templates],
				revalidate: true
			});
		}
	});

	/* ----------------------------------
	 * card actions
	 * ---------------------------------- */
	const handleEdit = (stage: IStageTemplate): void => {
		router.push(STAGES_BUILDER_ROUTES.STAGES_BUILDER_Template_UPDATE(stage._id));
	};

	const handleDeleteOrRestore = async (stage: IStageTemplate, actionType: 'delete' | 'restore'): Promise<void> => {
		setIsLoading(true);

		try {
			const actions = stageActions({id: stage._id});
			await actions[actionType]({});

			const successKey = actionType === 'restore' ? 'restored_successfully' : 'deleted_successfully';

			showSuccessToast({
				message: t(successKey, stage?.name ? {name: String(stage.name)} : {})
			});
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsLoading(false);
		}
	};

	/* ----------------------------------
	 * modal actions (create)
	 * ---------------------------------- */
	const handleCreateClick = (): void => {
		setModalState({isOpen: true, template: undefined});
	};

	const handleCloseModal = (): void => {
		setModalState({isOpen: false});
	};

	return {
		isLoading,
		stageActions,

		handleEdit,
		handleDeleteOrRestore,

		modalState,
		handleCreateClick,
		handleCloseModal
	};
};
