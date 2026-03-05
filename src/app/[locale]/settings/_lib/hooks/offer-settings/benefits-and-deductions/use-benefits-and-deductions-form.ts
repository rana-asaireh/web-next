import {useRouter} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useRouteHistory} from '@bloovo/web-core/hooks';
import {
	IBenefitItem,
	IBenefitsAndDeductionsFormValues,
	IUseBenefitsAndDeductionsFormReturn
} from '@settings/_lib/models/benefits-and-deductions.interface';
import {getValidationInputsSchemas} from '@settings/_lib/utils/benefits-and-deductions.schema';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {hasDuplicateBenefitNames} from '@settings/_lib/utils/benefits-and-deductions';
import {useBenefitsAndDeductionsActions} from './use-benefits-and-deductions-actions';
import {BENEFITS_AND_DEDUCTIONS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {BENEFITS_AND_DEDUCTIONS_API_LINKS} from '@settings/_lib/constants/api';
import {Errors} from '@bloovo/web-core/models';
import {BENEFITS_AND_DEDUCTIONS_PERMISSIONS} from '@settings/_lib/permissions/settings.benefits-and-deductions.permissions';
import {useCurrentUserContext} from '@providers/current-user-provider';

export const useBenefitsAndDeductionsForm = ({
	benefitData
}: {
	benefitData?: IBenefitItem;
}): IUseBenefitsAndDeductionsFormReturn => {
	const t = useTranslations('benefits_and_deductions');
	const {userFullData: user} = useCurrentUserContext();
	const router = useRouter();
	const {redirectToPreviousRoute} = useRouteHistory({router});
	const {onSubmit: handleAction, setErrors} = useBenefitsAndDeductionsActions();
	const benefitId = benefitData?._id;
	const isUpdateMode = !!benefitId;
	const form = useZodForm<IBenefitsAndDeductionsFormValues>({
		defaultValues: (benefitData || {}) as IBenefitsAndDeductionsFormValues,
		inputSchema: getValidationInputsSchemas({t}),
		validateDependencyFields: true,
		reValidateMode: 'onSubmit'
	});

	const onSubmit = async (data: IBenefitsAndDeductionsFormValues): Promise<void> => {
		// Check for duplicate variable names before submission
		if (hasDuplicateBenefitNames(data.benefits)) {
			setErrors({
				errors: [
					{
						property: 'benefits',
						error: {message: t('duplicate_benefits_error')}
					}
				]
			} as Errors);

			return;
		}
		const payloadData = {
			...data,
			salary_scale_units: Object.values(data.salary_scale_units || {}).filter(Boolean)
		};

		const actionType = isUpdateMode ? 'update' : 'create';
		await handleAction({
			payload: {...payloadData, _id: benefitId},
			actionType,
			onSuccess: async () => {
				if (isUpdateMode) {
					await revalidateByBaseApiKeys({
						keysToRevalidate: [BENEFITS_AND_DEDUCTIONS_API_LINKS.GET_BY_ID(benefitId!)],
						revalidate: true
					});
				}
				redirectToPreviousRoute({
					defaultRoute: getRouteWithLocale({
						route: BENEFITS_AND_DEDUCTIONS_ROUTES.LIST
					})
				});
			}
		});
	};

	const submitButtonPermission = !!benefitData
		? BENEFITS_AND_DEDUCTIONS_PERMISSIONS.canUpdateBenefitsAndDeductionsPage({user})
		: BENEFITS_AND_DEDUCTIONS_PERMISSIONS.canCreateBenefitsAndDeductionsPage({user});
	const submitLabel = benefitData ? t('update_benefits') : t('create_new_benefits');

	return {
		form,
		submitButtonPermission,
		submitLabel,
		onSubmit
	};
};
