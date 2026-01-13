'use client';

import {useSearchParams} from 'next/navigation';
import {IStage} from '@settings/_lib/models/stages-builder/stage.interface';
import {STAGES_BUILDER_ROUTES} from '@settings/_lib/constants/stages-builder/stages-builder-list/routes.constants';

export const useStageCardActions = (): {
	handleEdit: (stage: IStage) => void;
} => {
	const searchParams = useSearchParams();
	const templateId = searchParams.get('template');

	const handleEdit = (stage: IStage): void => {
		const editUrl = STAGES_BUILDER_ROUTES.STAGES_BUILDER_UPDATE(stage._id, templateId || undefined);
		window.location.href = editUrl;
	};

	return {
		handleEdit
	};
};
