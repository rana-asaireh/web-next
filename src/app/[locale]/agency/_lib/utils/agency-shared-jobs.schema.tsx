import {InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const getAgencySharedJobsFilterSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'sector',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: () => [],
			filterConfig: {
				accordianLabel: 'sector',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'functional_area',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: () => [],
			filterConfig: {
				accordianLabel: 'functional_area',
				isFilterInput: true
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'job_type',
			placeholder: t('select'),
			multiselect: true,
			SWRConfig,
			options: () => [],
			filterConfig: {
				accordianLabel: 'job_type',
				isFilterInput: true
			}
		}
	];
};
