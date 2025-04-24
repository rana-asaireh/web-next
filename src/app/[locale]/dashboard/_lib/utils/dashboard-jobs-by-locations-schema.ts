import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {IJbSegmentedControl} from '@/core/ui/components/jb-segmented-control/models/jb-segmented-control.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';

export const getSegmentedCountryCitySchema = ({
	t
}: {
	t: ITranslateFunction;
}): IJbSegmentedControl => {
	return {
		name: 'locationType',
		inputType: INPUT_TYPE.SEGMENTED_CONTROL,
		options: [
			{
				label: t('country'),
				value: 'country'
			},
			{
				label: t('city'),
				value: 'city'
			}
		]
	};
};
export const getNumberOfJobStatusSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		name: 'jobStatus',
		inputType: INPUT_TYPE.SELECT,
		fetchByApi: `${JOBS_API_LINKS.JOB_STATUS}?name=Published&name=Expired`,
		options: [],
		placeholder: t('status'),
		searchable: false
	};
};
