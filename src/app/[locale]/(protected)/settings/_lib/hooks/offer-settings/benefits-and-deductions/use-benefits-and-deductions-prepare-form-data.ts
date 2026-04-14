import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {BENEFITS_AND_DEDUCTIONS_API_LINKS, OFFER_API_LINKS} from '@settings/_lib/constants/api';
import {
	IBenefitItem,
	IBenefitItemSalaryScaleUnit,
	ISalaryScaleLevel
} from '@settings/_lib/models/benefits-and-deductions.interface';
import {IBaseLookup} from '@settings/_lib/models/lookups.interface';
import {formatSalaryScaleLevelsDataToFormData} from '@settings/_lib/utils/salary-scales';

export const useBenefitsAndDeductionsPrepareFormData = ({
	benefitId = ''
}: {
	benefitId?: string;
} = {}): {salaryScaleLevels: ISalaryScaleLevel[]; benefitData?: IBenefitItem; isLoading: boolean} => {
	const {data: salaryScaleLevels = [], isLoading: isLoadingSalaryScaleLevels} = useKbFetch<ISalaryScaleLevel[]>({
		url: OFFER_API_LINKS.OFFER_LETTERS_SALARY_SCALE_LEVELS
	});
	const {data = {}, isLoading: isLoadingBenefitData} = useKbFetch<IBenefitItem>({
		url: BENEFITS_AND_DEDUCTIONS_API_LINKS.GET_BY_ID(benefitId),
		shouldHitApi: !!benefitId
	});

	let benefitData = {...data} as IBenefitItem;
	if (benefitData) {
		benefitData = {
			...benefitData,
			country: (benefitData.country as IBaseLookup)?._id,
			city: (benefitData.city as IBaseLookup)?._id,
			candidate_nationalities: (benefitData.candidate_nationalities as IBaseLookup[])?.map((n) => n._id) || []
		};
		if (!!benefitData?.salary_scale_units?.length) {
			benefitData = {
				...benefitData,
				salary_scale_units: formatSalaryScaleLevelsDataToFormData(
					benefitData.salary_scale_units as IBenefitItemSalaryScaleUnit[]
				)
			};
		}
	}

	return {
		salaryScaleLevels,
		benefitData,
		isLoading: isLoadingSalaryScaleLevels || isLoadingBenefitData
	};
};
