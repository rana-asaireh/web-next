import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbSegmentedControl, InputSchema, ITranslatedEntity} from '@bloovo/web-core/ui';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {getFieldTranslation} from '@bloovo/web-core/utils';

export const getSegmentedCountryCitySchema = ({t}: {t: ITranslateFunction}): IKbSegmentedControl => {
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
export const getNumberOfJobStatusSchema = ({t, locale}: {t: ITranslateFunction; locale: string}): InputSchema => {
	return {
		name: 'jobStatus',
		inputType: INPUT_TYPE.DROPDOWN_MULTI_SELECT,
		SWRConfig,
		dropdownConfig: {
			api: `${JOBS_API_LINKS.JOB_STATUS}?name=Published&name=Expired`
		},
		options: ({data}) => {
			return (
				(data as ITranslatedEntity[])?.map((status) => ({
					label: getFieldTranslation({field: status, locale}) || status.name,
					value: status._id,
					id: status._id
				})) || []
			);
		},
		placeholder: t('status'),
		searchable: true
	};
};
