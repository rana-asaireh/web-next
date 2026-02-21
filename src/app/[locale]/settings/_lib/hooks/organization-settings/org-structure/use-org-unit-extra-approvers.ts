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

export const useOrgUnitExtraApprovers = ({
	orgId,
	initialApprovers,
	onClose,
	opened
}: IUseOrgUnitExtraApproversProps): IUseOrgUnitExtraApproversReturn => {
	const t = useTranslations('org_structure_settings');
	const initialApproversLength = initialApprovers?.length || 0;

	const methods = useZodForm<IOrgUnitExtraApproversFormData>({
		inputSchema: [],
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

	const isSubmitDisabled = !watchedApprovers?.length || watchedApprovers.some((level) => !level.admins?.length);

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
		watchedApprovers,
		isSubmitDisabled,
		t,
		orgId,
		handleSubmit: handleSubmit(onSubmit, handleFormErrors)
	};
};
