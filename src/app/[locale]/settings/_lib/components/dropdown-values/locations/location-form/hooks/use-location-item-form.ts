import useError from '@/core/hooks/use-error';
import {Errors} from '@/core/models/error.class';
import {jbFetch} from '@/core/utils/http/jb-fetch';
import {useState} from 'react';
import {FieldValues} from 'react-hook-form';
import {useSearchParams} from 'next/navigation';
import {IUseLocationItemForm} from '@settings/_lib/models/locations-interface';
import {LOCATIONS_LINKS} from '@settings/_lib/constants/api';
import {revalidateLocationList} from '@settings/_lib/utils/locations';
import {showSuccessToast} from '@/core/utils/notifications';
import {ITranslateFunction} from '@/core/models/translation.interface';

export const useLocationItemForm = ({
	t
}: {
	t: ITranslateFunction;
}): IUseLocationItemForm => {
	const [loading, setLoading] = useState(false);
	const {error, setErrors, resetErrors} = useError();
	const searchParams = useSearchParams();

	const getParamsToRevalidate = (): string => {
		return new URLSearchParams(
			Object.fromEntries(searchParams.entries())
		).toString();
	};

	const addLocationItem = async ({
		fieldData,
		closeLocationModal
	}: {
		fieldData: FieldValues;
		closeLocationModal?: () => void;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			await jbFetch(LOCATIONS_LINKS.CREATE_LOCATION, {
				method: 'POST',
				payload: {...fieldData}
			});
			await revalidateLocationList(getParamsToRevalidate());
			showSuccessToast({
				title: t('added_successfully'),
				message: t('added_successfully_message')
			});
			setLoading(false);
			closeLocationModal?.();
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	const deleteLocationItem = async ({
		locationId,
		restore = false
	}: {
		locationId: string;
		restore?: boolean;
	}): Promise<void> => {
		try {
			await jbFetch(
				`${LOCATIONS_LINKS.DELETE_LOCATION(locationId)}?restore=${restore}`,
				{
					method: 'DELETE'
				}
			);
			await revalidateLocationList(getParamsToRevalidate());
			showDeletedSuccessToast({restore});
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};
	const showDeletedSuccessToast = ({
		restore = false
	}: {
		restore?: boolean;
	}) => {
		const title = restore
			? t('restored_successfully')
			: t('deleted_successfully');
		const message = restore
			? t('restored_successfully_message')
			: t('deleted_successfully_message');
		showSuccessToast({
			title,
			message
		});
	};

	const editLocationItem = async ({
		locationId,
		fieldData,
		closeLocationModal
	}: {
		locationId: string;
		fieldData: FieldValues;
		closeLocationModal?: () => void;
	}): Promise<void> => {
		resetErrors();
		setLoading(true);
		try {
			await jbFetch(LOCATIONS_LINKS.UPDATE_LOCATION(locationId), {
				method: 'PUT',
				payload: {...fieldData}
			});
			await revalidateLocationList(getParamsToRevalidate());
			showSuccessToast({
				title: t('updated_successfully'),
				message: t('updated_successfully_message')
			});
			closeLocationModal?.();
		} catch (error) {
			setErrors(error as Errors);
			setLoading(false);
		}
	};

	return {
		loading,
		error,
		addLocationItem,
		editLocationItem,
		deleteLocationItem
	};
};
