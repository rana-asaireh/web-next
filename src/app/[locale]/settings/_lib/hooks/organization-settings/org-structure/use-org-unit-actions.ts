import {useState} from 'react';
import {TranslationValues, useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {ORG_STRUCTURE_UNIT_API_LINKS} from '@settings/_lib/constants/api';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useError} from '@bloovo/web-core/hooks';
import {IOrgUnitPayload} from '@settings/_lib/models/org-structure/org-structure.interface';
import {Errors, ITranslateFunction} from '@bloovo/web-core/models';

export const useOrgUnitActions = ({
	orgId
}: {
	orgId: string;
}): {
	isLoading: boolean;
	error: Errors | null;
	onAddUnit: (unitData: IOrgUnitPayload) => Promise<void>;
	onUpdateUnit: (unitId: string, unitData: IOrgUnitPayload) => Promise<void>;
	onDeleteUnit: (unitId: string) => Promise<void>;
	getModalTranslations: (unitName: string) => ITranslateFunction;
} => {
	const t = useTranslations('org_structure_settings');
	const {error, setErrors, resetErrors} = useError();
	const [isLoading, setIsLoading] = useState(false);

	function orgUnitActions() {
		return {
			create: async (unitData: IOrgUnitPayload) => {
				await kbFetch(ORG_STRUCTURE_UNIT_API_LINKS.CREATE_UNIT as string, {
					method: 'POST',
					payload: unitData
				});
			},
			update: async (unitId: string, unitData: IOrgUnitPayload) => {
				await kbFetch(ORG_STRUCTURE_UNIT_API_LINKS.UPDATE_UNIT({unitId}), {
					method: 'PUT',
					payload: unitData
				});
			},
			delete: async (unitId: string) => {
				await kbFetch(ORG_STRUCTURE_UNIT_API_LINKS.DELETE_UNIT({unitId}), {
					method: 'DELETE'
				});
			}
		};
	}

	const handleUnitAction = async (action: () => Promise<void>, successMessage: string) => {
		setIsLoading(true);
		resetErrors();
		try {
			await action();
			showSuccessToast({message: successMessage});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					ORG_STRUCTURE_UNIT_API_LINKS.GET_UNITS(orgId),
					ORG_STRUCTURE_UNIT_API_LINKS.CREATE_UNIT
				]
			});
		} catch (err) {
			setErrors(err as Error);
		} finally {
			setIsLoading(false);
		}
	};

	const onAddUnit = async (unitData: IOrgUnitPayload) => {
		await handleUnitAction(async () => {
			await orgUnitActions().create(unitData);
		}, t('unit_added_successfully'));
	};

	const onUpdateUnit = async (unitId: string, unitData: IOrgUnitPayload) => {
		await handleUnitAction(async () => {
			await orgUnitActions().update(unitId, unitData);
		}, t('unit_updated_successfully'));
	};

	const onDeleteUnit = async (unitId: string) => {
		await handleUnitAction(async () => {
			await orgUnitActions().delete(unitId);
		}, t('unit_deleted_successfully'));
	};

	const getModalTranslations = (unitName: string): ITranslateFunction => {
		return (key: string, values?: TranslationValues) => {
			const overrides: Record<string, () => string> = {
				delete_content: () => t('delete_content', {name: unitName}),
				restore_content: () => t('restore_content', {name: unitName})
			};

			return overrides[key]?.() ?? t(key, values);
		};
	};

	return {
		isLoading,
		error,
		onAddUnit,
		onUpdateUnit,
		onDeleteUnit,
		getModalTranslations
	};
};
