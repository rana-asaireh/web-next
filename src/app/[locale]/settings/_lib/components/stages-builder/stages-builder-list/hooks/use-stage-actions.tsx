'use client';

import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {STAGES_BUILDER_APIS} from '@settings/_lib/constants/stages-builder/stages-builder-list/apis';

export const useStageActions = (): {
	isLoading: boolean;
	deleteStage: (id: string, restore?: boolean) => Promise<void>;
	updateStageOrder: (id: string, order: number) => Promise<void>;
} => {
	const [isLoading, setIsLoading] = useState(false);
	const {setErrors} = useError();
	const t = useTranslations('stages_builder');

	const deleteStage = async (id: string, restore = false): Promise<void> => {
		setIsLoading(true);
		try {
			await kbFetch(STAGES_BUILDER_APIS.DELETE(id, restore), {
				method: 'DELETE'
			});

			showSuccessToast({
				message: t('deleted_successfully')
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [STAGES_BUILDER_APIS.GET_LIST('')],
				revalidate: true
			});
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsLoading(false);
		}
	};

	const updateStageOrder = async (id: string, order: number): Promise<void> => {
		setIsLoading(true);
		try {
			await kbFetch(STAGES_BUILDER_APIS.UPDATE_ORDER(id, order), {
				method: 'PUT'
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [STAGES_BUILDER_APIS.GET_LIST('')],
				revalidate: true
			});
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsLoading(false);
		}
	};

	return {
		isLoading,
		deleteStage,
		updateStageOrder
	};
};
