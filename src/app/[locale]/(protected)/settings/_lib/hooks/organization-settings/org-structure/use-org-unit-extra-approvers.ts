import {useEffect} from 'react';
import {useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {
	IOrgUnitExtraApproversFormData,
	IUseOrgUnitExtraApproversProps,
	IUseOrgUnitExtraApproversReturn
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {handleFormErrors} from '@bloovo/web-core/error';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';

import {getApproversArraySchema} from '@settings/_lib/utils/dynamic-levels-form/multi-selection-dropdown-approvers/multi-selection-dropdown-approvers-schema';
import {JOB_VACANCY_REQUISITION_API_LINKS} from '@settings/_lib/constants/api';
import {useError} from '@bloovo/web-core/hooks';

export const useOrgUnitExtraApprovers = ({
	orgId,
	initialApprovers,
	onClose,
	opened
}: IUseOrgUnitExtraApproversProps): IUseOrgUnitExtraApproversReturn => {
	const t = useTranslations('org_structure_settings');
	const {resetErrors, setErrors} = useError();
	const initialApproversLength = initialApprovers?.length || 0;

	const methods = useZodForm<IOrgUnitExtraApproversFormData>({
		inputSchema: [
			getApproversArraySchema({
				t,
				name: 'currentFinalApprovers',
				counterName: 'approverLevelsCounter',
				dropdownConfig: {
					api: `${JOB_VACANCY_REQUISITION_API_LINKS.APPROVERS}?limit=4000&org_structures=${orgId}`,
					searchTermKey: 'name'
				},
				formSchemaName: true
			})
		],
		defaultValues: {
			approverLevelsCounter: 0,
			currentFinalApprovers: []
		}
	});

	const {control, handleSubmit, reset} = methods;

	useEffect(() => {
		if (opened) {
			reset({
				approverLevelsCounter: initialApproversLength,
				currentFinalApprovers: initialApprovers.map(({order, admins}) => ({
					order: order,
					admins: admins.map((admin) => admin._id)
				}))
			});
		}
	}, [initialApproversLength, initialApprovers, reset, opened]);

	const watchedApprovers = useWatch({
		control,
		name: 'currentFinalApprovers'
	}) as {admins: string[]; order?: number}[] | undefined;

	const onSubmit = async (values: IOrgUnitExtraApproversFormData) => {
		try {
			resetErrors();
			const finalApprovers = values.currentFinalApprovers.map((level, index) => ({
				order: index + 1,
				admins: level.admins
			}));

			await kbFetch(ORG_STRUCTURE_API_LINKS.PATCH_ORG_STRUCTURE(orgId), {
				method: 'PATCH',
				payload: {final_approvers: finalApprovers}
			});

			showSuccessToast({message: t('org_structure_updated_successfully')});
			await revalidateByBaseApiKeys({
				keysToRevalidate: [ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE]
			});
			onClose();
		} catch (error) {
			setErrors(error as Error);
		}
	};

	return {
		methods,
		watchedApprovers,
		t,
		orgId,
		handleSubmit: handleSubmit(onSubmit, handleFormErrors)
	};
};
