'use client';

import {useEffect, useState} from 'react';
import {useTranslations, useLocale} from 'next-intl';
import {kbFetch, showSuccessToast, getFieldTranslation} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {STAGES_APIS} from '@settings/_lib/constants/api';
import {IStagesListItem, IUseStagesListActionsReturn} from '@settings/_lib/models/stages-builder/stage.interface';
import {findDraggedStage, isDroppedOnFixedStagesZone} from '@settings/_lib/utils/stages-builder/stages';
import {IKbListCardItem} from '@bloovo/web-core/ui';

export const useStagesListActions = ({stagesList}: {stagesList?: IStagesListItem[]}): IUseStagesListActionsReturn => {
	const t = useTranslations('stages_builder');
	const locale = useLocale();
	const {setErrors} = useError();
	const [orderedStages, setOrderedStages] = useState<IStagesListItem[]>([]);

	useEffect(() => {
		setOrderedStages(stagesList ?? []);
	}, [stagesList]);

	const handleReorder = async (reorderedStages: IStagesListItem[]): Promise<void> => {
		const dragged = findDraggedStage(reorderedStages, orderedStages);
		if (!dragged) return;
		if (dragged.stage.fixed) return;
		if (isDroppedOnFixedStagesZone(reorderedStages, dragged.newIndex)) return;

		const stagesBeforeChange = orderedStages;
		setOrderedStages(reorderedStages);

		try {
			await kbFetch(STAGES_APIS.REORDER_STAGE(dragged.stage._id, dragged.newIndex + 1), {
				method: 'PUT'
			});
		} catch (error) {
			setOrderedStages(stagesBeforeChange);
			setErrors(error as Errors);
		}
	};

	const handleDeleteStage = async ({item}: {actionType: string; item: IKbListCardItem}): Promise<void> => {
		const itemName = getFieldTranslation({locale, field: item}) || item.name || '';

		try {
			await kbFetch(STAGES_APIS.DELETE_STAGE(item._id), {
				method: 'DELETE'
			});
			showSuccessToast({
				message: t('deleted_successfully', {name: itemName})
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [STAGES_APIS.GET_ALL_STAGES]
			});
		} catch (error) {
			setErrors(error as Errors);
		}
	};

	return {
		orderedStages,
		handleDeleteStage,
		handleReorder
	};
};
