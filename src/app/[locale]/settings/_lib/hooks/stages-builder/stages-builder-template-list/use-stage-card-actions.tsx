'use client';

import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {showSuccessToast} from '@bloovo/web-core/utils';
import {IStageTemplate} from '@settings/_lib/models/stages-builder/stage.interface';
import {STAGES_BUILDER_ROUTES} from '@settings/_lib/constants/stages-builder/stages-builder-list/routes.constants';
import {useStageActions} from '@/app/[locale]/settings/_lib/hooks/stages-builder/stages-builder-template-list/use-stage-actions';

export const useStageCardActions = (): {
	handleEdit: (stage: IStageTemplate) => void;
	handleClickDeleteOrRestore: (stage: IStageTemplate, actionType: 'delete' | 'restore') => Promise<void>;
} => {
	const router = useRouter();
	const t = useTranslations('stages_builder');
	const {stageActions} = useStageActions();

	const handleEdit = (stage: IStageTemplate): void => {
		const editUrl = STAGES_BUILDER_ROUTES.STAGES_BUILDER_UPDATE(stage._id);
		router.push(editUrl);
	};

	const handleClickDeleteOrRestore = async (
		stage: IStageTemplate,
		actionType: 'delete' | 'restore'
	): Promise<void> => {
		const actions = stageActions({id: stage._id});
		await actions[actionType]({});
		const successMessageKey = actionType === 'restore' ? 'restored_successfully' : 'deleted_successfully';
		showSuccessToast({
			message: t(successMessageKey, stage?.name ? {name: String(stage.name)} : {})
		});
	};

	return {
		handleEdit,
		handleClickDeleteOrRestore
	};
};

export const useStageTemplateCreateActions = (): {
	handleCreateClick: () => void;
	modalState: {isOpen: boolean; template?: IStageTemplate};
	handleCloseModal: () => void;
} => {
	const [modalState, setModalState] = useState<{
		isOpen: boolean;
		template?: IStageTemplate;
	}>({isOpen: false});

	const handleCreateClick = (): void => {
		setModalState({isOpen: true, template: undefined});
	};

	const handleCloseModal = (): void => {
		setModalState({isOpen: false});
	};

	return {
		handleCreateClick,
		modalState,
		handleCloseModal
	};
};
