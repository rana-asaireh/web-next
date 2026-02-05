import {ITranslateFunction} from '@bloovo/web-core/models';
import {ICareerFairEvent} from '@career/_lib/models/career-fair-events.interface';
import {formatDate, getFieldTranslation} from '@bloovo/web-core/utils';
import {FILE_INPUT_TYPE, FILE_UPLOAD_CATEGORY, INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import dayjs from 'dayjs';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {IMAGE_MIME_TYPES} from '@core-adapter/_lib/constant/general';

export const CareerFairEventCardSchema = ({
	t,
	careerFairEvent,
	locale
}: {
	t: ITranslateFunction;
	careerFairEvent: ICareerFairEvent;
	locale: string;
}): {title: string; value: string}[] => {
	const cityName = getFieldTranslation({
		field: careerFairEvent.city,
		locale,
		translationKey: 'job_post'
	});

	const countryName = getFieldTranslation({
		field: careerFairEvent.country,
		locale,
		translationKey: 'job_post'
	});

	const countryAndCity = [cityName, countryName].filter(Boolean).join(t('comma') + ' ');

	return [
		{
			title: '',
			value: countryAndCity
		},
		{
			title: t('address'),
			value: careerFairEvent.address
		},
		{
			title: t('gender'),
			value: getFieldTranslation({
				field: careerFairEvent.gender,
				locale,
				translationKey: 'job_post'
			})
		},
		{
			title: t('start_date'),
			value: formatDate({locale, dateString: careerFairEvent.start_date})
		},
		{
			title: t('end_date'),
			value: formatDate({locale, dateString: careerFairEvent.end_date})
		}
	];
};

export const CareerFairEventFormFirstColSchema = ({
	t,
	baseDate
}: {
	t: ITranslateFunction;
	baseDate?: string;
}): InputSchema[] => {
	const date = baseDate ?? new Date();

	const todayDate = dayjs(date).toDate();
	const tomorrowDate = dayjs(date).add(1, 'day').toDate();

	return [
		{
			name: 'job_title',
			inputType: INPUT_TYPE.TEXT,
			label: t('job_title'),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'country',
			label: t('country'),
			placeholder: t('select'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.COUNTRIES,
				type: 'job_post'
			},
			validations: [{rule: 'required'}],
			SWRConfig
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'city',
			label: t('city'),
			placeholder: t('select'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.CITIES,
				dependentKey: 'country',
				dependentPreferredKey: 'country',
				type: 'job_post'
			},
			validations: [{rule: 'required'}],
			SWRConfig
		},
		{
			inputType: INPUT_TYPE.LOOKUP,
			name: 'gender',
			label: t('gender'),
			options: [],
			lookup: {
				key: LOOKUP_LINKS.GENDERS,
				type: 'job_post'
			},
			validations: [{rule: 'required'}],
			SWRConfig
		},
		{
			name: 'start_date',
			label: t('start_date'),
			placeholder: t('select'),
			inputType: INPUT_TYPE.DATE_PICKER,
			minDate: todayDate,
			validations: [
				{rule: 'required'},
				{
					rule: 'minDate',
					value: todayDate,
					message: t('minimum_date_is_date', {
						date: todayDate
					})
				},
				{
					rule: 'dateEarlierThan',
					message: t('field_must_be_less_than', {
						field: t('start_date'),
						value: ''
					}),
					matchField: 'end_date',
					isWithValue: true
				}
			]
		},
		{
			name: 'end_date',
			label: t('end_date'),
			placeholder: t('select'),
			inputType: INPUT_TYPE.DATE_PICKER,
			minDate: tomorrowDate,
			validations: [
				{rule: 'required'},
				{
					rule: 'minDate',
					value: tomorrowDate,
					message: t('minimum_date_is_date', {
						date: tomorrowDate
					})
				},
				{
					rule: 'dateLaterThan',
					message: t('field_must_be_more_than', {
						field: t('end_date')
					}),
					matchField: 'start_date',
					isWithValue: true
				}
			]
		}
	];
};

export const CareerFairEventFormSecondColSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			label: t('event_image'),
			name: 'image',
			fileApiConfig: FILE_API_CONFIG,
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
			dropzoneProps: {
				maxSize: 5
			},
			accept: IMAGE_MIME_TYPES,
			multiple: false
		},
		{
			name: 'address',
			inputType: INPUT_TYPE.TEXT_AREA,
			label: t('address'),
			placeholder: t('enter'),
			minRows: 5,
			validations: [{rule: 'required'}]
		},
		{
			name: 'active',
			label: t('status'),
			inputType: INPUT_TYPE.RADIO,
			direction: 'row',
			validations: [{rule: 'required'}],
			options: [
				{id: 'true', value: 'true', label: t('active')},
				{id: 'false', value: 'false', label: t('inactive')}
			]
		}
	];
};
