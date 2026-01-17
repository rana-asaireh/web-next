'use client';

import {useState} from 'react';
import {FieldValues} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {useError} from '@bloovo/web-core/hooks';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {STAGES_BUILDER_APIS} from '@settings/_lib/constants/stages-builder/stages-builder-list/apis';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';

export const useStageActions = (): {
	isLoading: boolean;
	stageActions: ({id}: {id?: string}) => FormActionHandlers;
	deleteStage: (id: string, restore?: boolean) => Promise<void>;
	updateStageOrder: (id: string, order: number) => Promise<void>;
} => {
	const [isLoading, setIsLoading] = useState(false);
	const {setErrors} = useError();
	const t = useTranslations('stages_builder');

	const stageActions = ({id}: {id?: string}): FormActionHandlers => {
		return {
			create: async ({..._payload}: FieldValues) => {
				// TODO: Implement create logic
			},
			update: async ({..._payload}: FieldValues) => {
				// TODO: Implement update logic
			},
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(STAGES_BUILDER_APIS.DELETE(id!), {
					method: 'DELETE',
					payload
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [STAGES_BUILDER_APIS.GET_ALL_STAGES],
					revalidate: true
				});
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(STAGES_BUILDER_APIS.DELETE(id!, true), {
					method: 'DELETE',
					payload
				});
				await revalidateByBaseApiKeys({
					keysToRevalidate: [STAGES_BUILDER_APIS.GET_ALL_STAGES],
					revalidate: true
				});
			}
		};
	};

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
				keysToRevalidate: [STAGES_BUILDER_APIS.GET_ALL_STAGES],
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
				method: 'PUT',
				payload: {}
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [STAGES_BUILDER_APIS.GET_ALL_STAGES],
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
		stageActions,
		deleteStage,
		updateStageOrder
	};
};
