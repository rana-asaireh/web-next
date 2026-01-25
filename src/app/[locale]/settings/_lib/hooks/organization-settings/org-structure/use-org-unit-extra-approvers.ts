import {useEffect} from 'react';
import {useWatch} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {useKbDynamicFormArray} from '@core-adapter/_lib/hooks/use-kb-dynamic-form-array';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {
	IOrgUnitExtraApproversFormData,
	IUseOrgUnitExtraApproversProps,
	IUseOrgUnitExtraApproversReturn
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {handleFormErrors} from '@bloovo/web-core/error';

export const useOrgUnitExtraApprovers = ({
	orgId,
	initialApprovers,
	onClose
}: IUseOrgUnitExtraApproversProps): IUseOrgUnitExtraApproversReturn => {
	const t = useTranslations('org_structure_settings');
	const initialApproversLength = initialApprovers?.length || 0;

	const methods = useZodForm<IOrgUnitExtraApproversFormData>({
		inputSchema: []
	});

	const {control, handleSubmit, setValue, reset} = methods;

	useEffect(() => {
		if (initialApproversLength) {
			reset({
				approverLevelsCounter: initialApproversLength,
				currentFinalApprovers: initialApprovers.map((approver) => ({
					order: approver.order,
					admins: approver.admins.map((admin) =>
						typeof admin === 'object' ? (admin as {_id: string})._id : admin
					)
				}))
			});
		}
	}, [initialApproversLength, initialApprovers, reset]);

	const {fields, counterValue, handleIncrement, handleDecrement} = useKbDynamicFormArray({
		control,
		name: 'currentFinalApprovers',
		counterName: 'approverLevelsCounter',
		appendValue: undefined,
		setValue
	});

	const watchedApprovers = useWatch({
		control,
		name: 'currentFinalApprovers'
	});

	const onSubmit = async (values: IOrgUnitExtraApproversFormData) => {
		const finalApprovers = values.currentFinalApprovers.map((level, index) => ({
			order: index + 1,
			admins: level.admins
		}));

		await kbFetch(ORG_STRUCTURE_API_LINKS.PATCH_ORG_STRUCTURE(orgId), {
			method: 'PATCH',
			payload: {final_approvers: finalApprovers}
		});

		showSuccessToast({message: t('org_structure_updated_successfully')});
		onClose();
	};

	return {
		methods,
		fields,
		watchedApprovers,
		t,
		orgId,
		counterValue,
		handleIncrement,
		handleDecrement,
		handleSubmit: handleSubmit(onSubmit, handleFormErrors)
	};
};
