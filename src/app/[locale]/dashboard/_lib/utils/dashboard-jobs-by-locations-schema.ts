import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbSegmentedControl, InputSchema} from '@bloovo/web-core/ui';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getSegmentedCountryCitySchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbSegmentedControl => {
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
		SWRConfig,
		// Updated to match the new fetchByApi implementation; will be revised again during page refactor
		fetchByApi: {
			api: `${JOBS_API_LINKS.JOB_STATUS}?name=Published&name=Expired`
		},
		options: [],
		placeholder: t('status'),
		searchable: false
	};
};
