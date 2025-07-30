import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {INTERVIEW_LOCATIONS_TYPES} from '@jobs/_lib/constants/hiring-process';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getLocationEmployerListSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.SELECT,
		SWRConfig,
		name: 'address',
		errorFieldPrefix: 'slots.0',
		label: t('location'),
		options: [],
		isDebounced: true,
		placeholder: t('select'),
		validations: [{rule: 'required'}]
	};
};

export const getInterviewLocationTypeSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.RADIO,
		name: 'address_type',
		label: t('location_selection'),
		options: [
			{
				id: INTERVIEW_LOCATIONS_TYPES.DROPDOWN,
				value: INTERVIEW_LOCATIONS_TYPES.DROPDOWN,
				label: t('dropdown')
			},
			{
				id: INTERVIEW_LOCATIONS_TYPES.MAP,
				value: INTERVIEW_LOCATIONS_TYPES.MAP,
				label: t('map')
			}
		],
		direction: 'row'
	};
};

export const getInterviewLocationMapSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		name: 'map_location',
		label: t('location'),
		placeholder: t('enter_location')
	};
};

export const getInterviewLocationMapValueSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		name: 'map_location_text',
		label: t('search_for_address'),
		placeholder: t('enter_location'),
		clearable: true,
		isDebounced: true,
		validations: [{rule: 'required'}]
	};
};
