import {ICareerFairEvent, ICareerFairInfoItem} from '@career/_lib/models/career-fair-events.interface';
import {ITranslateFunction, LanguagesAbbreviations} from '@bloovo/web-core/models';
import {formatDate, getFieldTranslation, getUserFullAddress} from '@bloovo/web-core/utils';
import {FILE_INPUT_TYPE, FILE_UPLOAD_CATEGORY, INPUT_TYPE} from '@bloovo/web-core/constants';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {IKbOptionsCallBackParams, LOOKUP_TYPES} from '@bloovo/web-core/inputs';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import dayjs from 'dayjs';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {IMAGE_MIME_TYPES} from '@core-adapter/_lib/constant/general';
import {LookupsType} from '@settings/_lib/models/lookups.type';
import {getLookupOptions, buildLookupUrl} from '@settings/_lib/utils/lookups';
import {LOOKUPS} from '@settings/_lib/constants/lookups.constant';

export const CareerFairEventCardSchema = ({
	t,
	careerFairEvent,
	locale
}: {
	t: ITranslateFunction;
	careerFairEvent: ICareerFairEvent;
	locale: string;
}): ICareerFairInfoItem[] => {
	const {city, country, address, gender, start_date, end_date} = careerFairEvent || {};
	const cityName = getFieldTranslation({
		field: city,
		locale,
		translationKey: 'job_post'
	});
	const countryName = getFieldTranslation({
		field: country,
		locale,
		translationKey: 'job_post'
	});
	const fullAddress = getUserFullAddress({t, city: cityName, country: countryName});

	return [
		{
			title: '',
			value: fullAddress
		},
		{
			title: t('address'),
			value: address,
			withTruncated: true
		},
		{
			title: t('gender'),
			value: getFieldTranslation({
				field: gender,
				locale,
				translationKey: 'job_post'
			})
		},
		{
			title: t('start_date'),
			value: formatDate({locale, dateString: start_date})
		},
		{
			title: t('end_date'),
			value: formatDate({locale, dateString: end_date})
		}
	];
};

export const CareerFairEventFormFirstColSchema = ({
	t,
	baseDate,
	locale
}: {
	t: ITranslateFunction;
	locale: LanguagesAbbreviations;
	baseDate?: string;
}): InputSchema[] => {
	const now = new Date();
	const date = baseDate ? (new Date(baseDate) > now ? now : new Date(baseDate)) : now;
	const todayDate = dayjs(date).toDate();
	const tomorrowDate = dayjs(date).add(1, 'day').toDate();

	return [
		{
			name: 'job_title',
			inputType: INPUT_TYPE.TEXT,
			label: t('job_title'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'country',
			label: t('country'),
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					lookupValue: LOOKUPS.COUNTRIES,
					queryString: '',
					listOrder: 'job_post:asc'
				})
			},
			options: ({data}: IKbOptionsCallBackParams): IKbOption[] =>
				getLookupOptions({
					data,
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					locale
				}),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'city',
			label: t('city'),
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					lookupValue: LOOKUPS.CITIES,
					queryString: '',
					listOrder: 'job_post:asc'
				}),
				affectingFieldKey: 'country'
			},
			options: ({data}: IKbOptionsCallBackParams): IKbOption[] =>
				getLookupOptions({
					data,
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					locale
				}),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'gender',
			label: t('gender'),
			dropdownConfig: {
				api: buildLookupUrl({
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					lookupValue: LOOKUPS.GENDERS,
					queryString: '',
					listOrder: 'job_post:asc'
				})
			},
			options: ({data}: IKbOptionsCallBackParams): IKbOption[] =>
				getLookupOptions({
					data,
					lookupType: LOOKUP_TYPES.JOB_POST as LookupsType,
					locale
				}),
			validations: [{rule: 'required'}]
		},
		{
			name: 'start_date',
			label: t('start_date'),
			placeholder: t('select'),
			inputType: INPUT_TYPE.DATE_PICKER,
			minDate: todayDate,
			outputDateFormatPattern: 'YYYY-MM-DD',
			validations: [
				{rule: 'required'},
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
			outputDateFormatPattern: 'YYYY-MM-DD',
			inputType: INPUT_TYPE.DATE_PICKER,
			minDate: tomorrowDate,
			validations: [
				{rule: 'required'},
				{
					rule: 'dateLaterThan',
					message: t('field_must_be_more_than', {
						field: t('end_date'),
						value: ''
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
				maxSize: 5,
				deleteOnSubmit: true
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
			resize: 'vertical',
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
