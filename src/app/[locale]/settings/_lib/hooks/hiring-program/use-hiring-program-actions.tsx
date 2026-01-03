import {useRouter} from 'next/navigation';
import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {HIRING_PROGRAM_API_LINKS} from '@settings/_lib/constants/api';
import {HIRING_PROGRAM_ROUTES} from '@settings/_lib/constants/routes.constants';
import {IKbListCardItem} from '@bloovo/web-core/ui';
import {handleRouting} from '@auth/_lib/utils/routes-management';
import {IUseHiringProgramActionsReturn} from '@settings/_lib/models/hiring-program/hiring-program.interface';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {useSearchParams} from 'next/navigation';
import {useError, useRouteHistory} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const useHiringProgramActions = (): IUseHiringProgramActionsReturn => {
	const router = useRouter();
	const {redirectToPreviousRoute} = useRouteHistory({router});
	const [isSubmittingHiringProgram, setIsSubmittingHiringProgram] = useState(false);
	const t = useTranslations('hiring_program');
	const {setErrors} = useError();
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');
	const queryString = params.toString();

	const hiringProgramActions = ({id}: {id?: string}): FormActionHandlers => {
		return {
			create: async (payload: FieldValues) => {
				await kbFetch(HIRING_PROGRAM_API_LINKS.CREATE, {
					method: 'POST',
					payload
				});
			},
			update: async (payload: FieldValues) => {
				await kbFetch(HIRING_PROGRAM_API_LINKS.UPDATE(id!), {
					method: 'PUT',
					payload
				});
			},
			delete: async () => {
				await kbFetch(HIRING_PROGRAM_API_LINKS.DELETE(id!, false), {
					method: 'DELETE'
				});
			},
			restore: async () => {
				await kbFetch(HIRING_PROGRAM_API_LINKS.DELETE(id!, true), {
					method: 'DELETE'
				});
			}
		};
	};

	const onSubmit = async ({
		formValue,
		actionType
	}: {
		formValue: FieldValues;
		actionType: keyof FormActionHandlers;
	}) => {
		setIsSubmittingHiringProgram(true);
		try {
			const actions = hiringProgramActions({id: formValue._id});

			await actions[actionType](formValue);

			showSuccessToast({
				message: getSuccessMessage({
					actionType
				})
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					`${HIRING_PROGRAM_API_LINKS.GET_ALL}?${queryString}`,
					...(formValue?._id ? [HIRING_PROGRAM_API_LINKS.GET_BY_ID(formValue._id)] : [])
				],
				revalidate: true
			});
			redirectToPreviousRoute({defaultRoute: getRouteWithLocale({route: HIRING_PROGRAM_ROUTES.LIST})});
		} catch (error) {
			setErrors(error as Errors);
		} finally {
			setIsSubmittingHiringProgram(false);
		}
	};

	const getSuccessMessage = ({actionType}: {actionType: keyof FormActionHandlers}): string => {
		switch (actionType) {
			case 'create':
				return t('hiring_program_created_successfully');
			case 'update':
				return t('hiring_program_updated_successfully');
			case 'delete':
				return t('hiring_program_deleted_successfully');
			case 'restore':
				return t('hiring_program_restored_successfully');
		}
	};

	const onClickEditButton = ({item}: {item: IKbListCardItem}) => {
		handleRouting({
			targetUrl: HIRING_PROGRAM_ROUTES.UPDATE.replace('[id]', item._id),
			router
		});
	};

	const onClickDeleteButton = async (params: {actionType: string; item: IKbListCardItem}) => {
		const {actionType, item} = params;
		try {
			setIsSubmittingHiringProgram(true);
			const actions = hiringProgramActions({id: item._id});
			await actions[actionType as 'delete' | 'restore']({...item});

			const successMessageKey =
				actionType === 'restore'
					? 'hiring_program_restored_successfully'
					: 'hiring_program_deleted_successfully';

			await revalidateByBaseApiKeys({
				keysToRevalidate: [`${HIRING_PROGRAM_API_LINKS.GET_ALL}?${queryString}`]
			});

			showSuccessToast({
				message: t(successMessageKey)
			});
		} finally {
			setIsSubmittingHiringProgram(false);
		}
	};

	const onClickCreateButton = () => {
		handleRouting({
			targetUrl: HIRING_PROGRAM_ROUTES.CREATE,
			router
		});
	};

	return {
		hiringProgramActions,
		onSubmit,
		onClickEditButton,
		onClickDeleteButton,
		onClickCreateButton,
		isSubmittingHiringProgram
	};
};
