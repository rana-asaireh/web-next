import {usePathname, useRouter, useSearchParams} from 'next/navigation';
import {FieldValues, UseFormGetValues, UseFormSetValue} from 'react-hook-form';
import {SegmentedControlItem} from '@mantine/core';
import {useEffect} from 'react';
import {ITranslateFunction} from '@core/models/translation.interface';
import {SORTING_OPTIONS} from '@core/constants/general';
import {getJobSortApplicantsTypeOptions} from '@jobs/_lib/utils/job-sort-applicants-schema';

const useJobSortApplicants = ({
	getValues,
	setValue,
	t
}: {
	getValues: UseFormGetValues<FieldValues>;
	setValue: UseFormSetValue<FieldValues>;
	t: ITranslateFunction;
}): {
	options: SegmentedControlItem[];
	updateJobSortApplicantsInUrl: () => void;
	updateJobSortApplicantsTypeInUrl: () => void;
} => {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const isSortInUrl = searchParams.has('sort');
	const options = getJobSortApplicantsTypeOptions({
		isSortInUrl: !isSortInUrl,
		t
	});

	const handleSortParamUpdate = () => {
		const sortParam = searchParams.get('sort');
		if (sortParam) {
			const [jobSortApplicantsBy, jobSortApplicantsType] =
				sortParam.split(':');
			setValue('jobSortApplicantsBy', jobSortApplicantsBy);
			setValue(
				'jobSortApplicantsType',
				jobSortApplicantsType || SORTING_OPTIONS.DESC
			);
		}
		const jobSortApplicantsBy = getValues('jobSortApplicantsBy');
		if (jobSortApplicantsBy) {
			updateUrlWithSort(
				getValues('jobSortApplicantsType'),
				jobSortApplicantsBy
			);
		}
	};

	useEffect(() => {
		handleSortParamUpdate();
	}, [searchParams]);

	const updateUrlWithSort = (
		jobSortApplicantsType: string,
		jobSortApplicantsBy: string | undefined
	) => {
		const updatedParams = new URLSearchParams(searchParams);
		if (jobSortApplicantsBy)
			updatedParams.set(
				'sort',
				`${jobSortApplicantsBy}:${jobSortApplicantsType}`
			);
		else updatedParams.delete('sort');
		router.push(`${pathname}?${updatedParams.toString()}`);
	};

	const updateJobSortApplicantsInUrl = () => {
		const jobSortApplicantsBy = getValues('jobSortApplicantsBy');
		let jobSortApplicantsType = getValues('jobSortApplicantsType');

		if (!isSortInUrl) {
			jobSortApplicantsType = SORTING_OPTIONS.DESC;
			setValue('jobSortApplicantsType', jobSortApplicantsType);
		}

		updateUrlWithSort(jobSortApplicantsType, jobSortApplicantsBy);
	};

	const updateJobSortApplicantsTypeInUrl = () => {
		const jobSortApplicantsType = getValues('jobSortApplicantsType');
		const jobSortApplicantsBy = getValues('jobSortApplicantsBy');
		updateUrlWithSort(jobSortApplicantsType, jobSortApplicantsBy);
	};

	return {
		updateJobSortApplicantsInUrl,
		updateJobSortApplicantsTypeInUrl,
		options
	};
};

export default useJobSortApplicants;
