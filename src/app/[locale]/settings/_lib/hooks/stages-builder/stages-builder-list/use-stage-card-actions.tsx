'use client';

import {useTranslations} from 'next-intl';
import {showSuccessToast} from '@bloovo/web-core/utils';
import {IStage} from '@settings/_lib/models/stages-builder/stage.interface';
import {useStageActions} from '@/app/[locale]/settings/_lib/hooks/stages-builder/stages-builder-list/use-stage-actions';

export const useStageCardActions = (): {
	handleEdit: (stage: IStage) => void;
	handleClickDeleteOrRestore: (stage: IStage, actionType: 'delete' | 'restore') => Promise<void>;
} => {
	const t = useTranslations('stages_builder');
	const {stageActions} = useStageActions();

	const handleEdit = (stage: IStage): void => {
		const editUrl = `/admin/stages-builder/update/${stage._id}`;
		window.location.href = editUrl;
	};

	const handleClickDeleteOrRestore = async (stage: IStage, actionType: 'delete' | 'restore'): Promise<void> => {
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
