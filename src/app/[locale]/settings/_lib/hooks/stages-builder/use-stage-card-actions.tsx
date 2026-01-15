'use client';

import {useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {showSuccessToast} from '@bloovo/web-core/utils';
import {IStage} from '@settings/_lib/models/stages-builder/stage.interface';
import {STAGES_BUILDER_ROUTES} from '@settings/_lib/constants/stages-builder/stages-builder-list/routes.constants';
import {useStageActions} from '@settings/_lib/hooks/stages-builder/use-stage-actions';

export const useStageCardActions = (): {
	handleEdit: (stage: IStage) => void;
	handleClickDeleteOrRestore: (stage: IStage, actionType: 'delete' | 'restore') => Promise<void>;
} => {
	const searchParams = useSearchParams();
	const templateId = searchParams.get('template');
	const t = useTranslations('stages_builder');
	const {stageActions} = useStageActions();

	const handleEdit = (stage: IStage): void => {
		const editUrl = STAGES_BUILDER_ROUTES.STAGES_BUILDER_UPDATE(stage._id, templateId || undefined);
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
