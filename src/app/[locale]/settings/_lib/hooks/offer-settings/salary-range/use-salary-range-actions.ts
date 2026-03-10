import {FieldValues} from 'react-hook-form';
import {kbFetch, showSuccessToast, showDangerToast} from '@bloovo/web-core/utils';
import {ActionsType} from '@users/_lib/models/users-group/users-group.types';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {OFFER_API_LINKS} from '@settings/_lib/constants/api';
import {useTranslations} from 'next-intl';
import {useState} from 'react';
import {useError} from '@bloovo/web-core/hooks';
import {Errors} from '@bloovo/web-core/models';
import {ISalaryRangeActionsReturns} from '@settings/_lib/models/offer-settings/salary-range.interface';

export const useSalaryRangeActions = ({closeModal}: {closeModal?: () => void}): ISalaryRangeActionsReturns => {
	const t = useTranslations('salary_range');
	const [isSubmittingSalaryRange, setIsSubmittingSalaryRange] = useState(false);
	const {setErrors, error, resetErrors} = useError();
	const salaryRangeActions = () => {
		return {
			create: async ({...payload}: FieldValues) => {
				await kbFetch(OFFER_API_LINKS.CREATE_SALARY_RANGE, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: FieldValues) => {
				await kbFetch(OFFER_API_LINKS.UPDATE_SALARY_RANGE({id: payload._id}), {
					method: 'PUT',
					payload
				});
			},
			delete: async ({...payload}: FieldValues) => {
				await kbFetch(
					OFFER_API_LINKS.DELETE_SALARY_RANGE({
						id: payload._id,
						isRestore: false
					}),
					{
						method: 'DELETE'
					}
				);
			},
			restore: async ({...payload}: FieldValues) => {
				await kbFetch(
					OFFER_API_LINKS.DELETE_SALARY_RANGE({
						id: payload._id,
						isRestore: true
					}),
					{
						method: 'DELETE'
					}
				);
			},
			createPosition: async ({...payload}: FieldValues) => {
				await kbFetch(OFFER_API_LINKS.CREATE_SALARY_POSITION({id: payload._id}), {
					method: 'PUT',
					payload
				});
			}
		};
	};
	const onSubmit = async ({
		formValue,
		actionType
	}: {
		formValue: FieldValues;
		actionType: ActionsType | 'createPosition';
	}) => {
		setIsSubmittingSalaryRange(true);
		resetErrors();
		try {
			const actions = salaryRangeActions();
			await actions[actionType](formValue);
			showSuccessToast({
				message: getSuccessMessage({
					actionType,
					groupName: formValue.name
				})
			});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [OFFER_API_LINKS.GET_SALARY_RANGES_LIST]
			});
			closeModal?.();
		} catch (error) {
			setErrors(error as Errors);
			if (actionType === 'delete') {
				showDangerToast({
					message: (error as Errors)?.message
				});
			}
		} finally {
			setIsSubmittingSalaryRange(false);
		}
	};
	const getSuccessMessage = ({
		actionType,
		groupName
	}: {
		actionType: ActionsType | 'createPosition';
		groupName: string;
	}): string => {
		switch (actionType) {
			case 'create':
				return t('salary_range_created_successfully', {groupName});
			case 'update':
				return t('salary_range_updated_successfully', {groupName});
			case 'delete':
				return t('salary_range_deleted_successfully', {groupName});
			case 'restore':
				return t('salary_range_restored_successfully', {groupName});
			case 'createPosition':
				return t('create_position_successfully', {groupName});
		}
	};

	return {
		onSubmit,
		isSubmittingSalaryRange,
		error,
		resetErrors
	};
};
