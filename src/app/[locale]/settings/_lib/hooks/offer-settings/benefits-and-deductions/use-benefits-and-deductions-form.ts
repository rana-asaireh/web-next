import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {useError, useRouteHistory} from '@bloovo/web-core/hooks';
import {showDangerToast, showSuccessToast} from '@bloovo/web-core/utils';
import {
	IBenefitItem,
	IBenefitsAndDeductionsFormValues,
	ISalaryScaleLevel,
	IUseBenefitsAndDeductionsFormReturn
} from '@settings/_lib/models/benefits-and-deductions.interface';
import {getValidationInputsSchemas} from '@settings/_lib/utils/benefits-and-deductions.schema';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {hasDuplicateBenefitNames} from '@settings/_lib/utils/benefits-and-deductions';
import {useBenefitsAndDeductionsActions} from './use-benefits-and-deductions-actions';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {BENEFITS_AND_DEDUCTIONS_API_LINKS} from '@settings/_lib/constants/api';
import {BENEFITS_AND_DEDUCTIONS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';
import {getSalaryScaleLevelsIdsFromFormData} from '@settings/_lib/utils/salary-scales';

export const useBenefitsAndDeductionsForm = ({
	benefitData,
	salaryScaleLevels
}: {
	benefitData?: IBenefitItem;
	salaryScaleLevels: ISalaryScaleLevel[];
}): IUseBenefitsAndDeductionsFormReturn => {
	const t = useTranslations('benefits_and_deductions');
	const router = useRouter();
	const {redirectToPreviousRoute} = useRouteHistory({router});
	const [isSubmitting, setIsSubmitting] = useState(false);
	const {setErrors, resetErrors} = useError();
	const {benefitsAndDeductionsActions} = useBenefitsAndDeductionsActions();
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
			showDangerToast({message: t('duplicate_benefits_error'), t});

			return;
		}

		setIsSubmitting(true);
		resetErrors();

		try {
			const salaryScaleUnits = getSalaryScaleLevelsIdsFromFormData({
				formData: data,
				salaryScaleLevels
			});

			const payloadData = {
				salary_scale_units: salaryScaleUnits,
				country: data.country || undefined,
				city: data.city || undefined,
				candidate_nationalities: data.candidate_nationalities || [],
				name: data.name,
				benefits: data.benefits
			};
			const actions = benefitsAndDeductionsActions({id: benefitId});
			const actionType = isUpdateMode ? 'update' : 'create';
			await actions[actionType](payloadData);

			showSuccessToast({
				message: t(isUpdateMode ? 'benefit_updated_successfully' : 'benefit_created_successfully')
			});

			await revalidateByBaseApiKeys({
				keysToRevalidate: [BENEFITS_AND_DEDUCTIONS_API_LINKS.GET_ALL],
				revalidate: true
			});

			redirectToPreviousRoute({
				defaultRoute: getRouteWithLocale({
					route: BENEFITS_AND_DEDUCTIONS_ROUTES.LIST
				})
			});
		} catch (err) {
			setErrors(err as Error);
		} finally {
			setIsSubmitting(false);
		}
	};

	return {
		form,
		isSubmitting,
		onSubmit
	};
};
