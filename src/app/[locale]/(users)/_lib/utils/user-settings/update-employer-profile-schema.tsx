import {MIME_TYPES} from '@mantine/dropzone';
import {INPUT_TYPE, FILE_INPUT_TYPE, FILE_UPLOAD_CATEGORY} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IEmployerProfileSection} from '@users/_lib/models/user-settings.interface';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {IconUser} from '@tabler/icons-react';
import {InputSchema} from '@bloovo/web-core/ui';
import {LOOKUP_LINKS} from '@settings/_lib/constants/api';
import {getLookupOptions} from '@settings/_lib/utils/lookups';
import {LookupsType} from '@settings/_lib/models/lookups.type';

export const OUTPUT_DATE_FORMAT_PATTERN = 'YYYY-MM-DD';

export const getUpdateEmployerProfileSchema = ({
	t,
	locale = 'EN'
}: {
	t: ITranslateFunction;
	locale?: string;
}): IEmployerProfileSection[] => {
	const generalInformationSchema: IEmployerProfileSection = {
		title: undefined,
		fields: [
			{
				inputType: INPUT_TYPE.TEXT,
				label: t('company_name'),
				name: 'company_name',
				placeholder: t('enter'),
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.DROPDOWN,
				SWRConfig,
				label: t('country'),
				name: 'company_country',
				placeholder: t('select'),
				columnsSpan: {lg: 6},
				options: ({data}) => {
					return getLookupOptions({
						data,
						lookupType: 'job_seeker' as LookupsType,
						locale
					});
				},
				dropdownConfig: {
					api: LOOKUP_LINKS.COUNTRIES({lookupType: 'job_seeker'})
				},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.DROPDOWN,
				SWRConfig,
				name: 'company_city',
				label: t('city'),
				placeholder: t('select'),
				columnsSpan: {lg: 6},
				options: ({data}) => {
					return getLookupOptions({
						data,
						lookupType: 'job_seeker' as LookupsType,
						locale
					});
				},
				dropdownConfig: {
					api: LOOKUP_LINKS.CITIES({lookupType: 'job_seeker'}),
					affectingFieldKey: 'company_country'
				},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.DROPDOWN,
				SWRConfig,
				name: 'company_sector',
				label: t('sector'),
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}],
				placeholder: t('select'),
				options: ({data}) => {
					return getLookupOptions({
						data,
						lookupType: 'job_post' as LookupsType,
						locale
					});
				},
				dropdownConfig: {
					api: LOOKUP_LINKS.SECTORS({lookupType: 'job_post'})
				}
			},
			{
				inputType: INPUT_TYPE.DATE_PICKER,
				name: 'establishment_date',
				label: t('establishment_date'),
				placeholder: t('select'),
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}],
				outputDateFormatPattern: OUTPUT_DATE_FORMAT_PATTERN
			},
			{
				inputType: INPUT_TYPE.DROPDOWN,
				SWRConfig,
				name: 'company_type',
				label: t('company_type'),
				placeholder: t('select'),
				columnsSpan: {lg: 6},
				options: ({data}) => {
					return getLookupOptions({
						data,
						lookupType: 'employer' as LookupsType,
						locale
					});
				},
				dropdownConfig: {
					api: LOOKUP_LINKS.COMPANY_TYPES({lookupType: 'employer'})
				},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.DROPDOWN,
				SWRConfig,
				name: 'company_classification',
				label: t('classification'),
				placeholder: t('select'),
				columnsSpan: {lg: 6},
				options: ({data}) => {
					return getLookupOptions({
						data,
						lookupType: 'employer' as LookupsType,
						locale
					});
				},
				dropdownConfig: {
					api: LOOKUP_LINKS.COMPANY_CLASSIFICATIONS({lookupType: 'employer'})
				},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.DROPDOWN,
				SWRConfig,
				name: 'company_size',
				label: t('number_of_employees'),
				placeholder: t('select'),
				validations: [{rule: 'required'}],
				options: ({data}) => {
					return getLookupOptions({
						data,
						lookupType: 'employer' as LookupsType,
						locale
					});
				},
				dropdownConfig: {
					api: LOOKUP_LINKS.COMPANY_SIZES({lookupType: 'employer'})
				},
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'cr_number',
				label: t('cr_number'),
				placeholder: t('enter'),
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.URL,
				name: 'website_url',
				label: t('website_url'),
				placeholder: t('enter'),
				columnsSpan: {lg: 6},
				validations: [
					{
						rule: 'url'
					}
				]
			}
		]
	};

	const motherCompanyLocationSchema: IEmployerProfileSection = {
		title: t('mother_company_location'),
		fields: [
			{
				inputType: INPUT_TYPE.DROPDOWN,
				SWRConfig,
				label: t('country'),
				name: 'mother_company_country',
				placeholder: t('select'),
				valuePath: 'mother_company_location.mother_company_country',
				columnsSpan: {lg: 6},
				options: ({data}) => {
					return getLookupOptions({
						data,
						lookupType: 'job_seeker' as LookupsType,
						locale
					});
				},
				dropdownConfig: {
					api: LOOKUP_LINKS.COUNTRIES({lookupType: 'job_seeker'})
				}
			},
			{
				inputType: INPUT_TYPE.DROPDOWN,
				SWRConfig,
				name: 'mother_company_city',
				label: t('city'),
				valuePath: 'mother_company_location.mother_company_city',
				placeholder: t('select'),
				columnsSpan: {lg: 6},
				options: ({data}) => {
					return getLookupOptions({
						data,
						lookupType: 'job_seeker' as LookupsType,
						locale
					});
				},
				dropdownConfig: {
					api: LOOKUP_LINKS.CITIES({lookupType: 'job_seeker'}),
					affectingFieldKey: 'mother_company_country'
				}
			}
		]
	};

	const contactInformationSchema: IEmployerProfileSection = {
		fields: [
			{
				inputType: INPUT_TYPE.TEXT,
				label: t('first_name_of_contact_person'),
				name: 'first_name',
				placeholder: t('enter'),
				validations: [{rule: 'required'}],
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				label: t('last_name_of_contact_person'),
				name: 'last_name',
				placeholder: t('enter'),
				validations: [{rule: 'required'}],
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.PHONE,
				label: t('mobile_number'),
				name: 'phone_number',
				placeholder: '+971',
				validations: [{rule: 'required'}],
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'address_line_1',
				placeholder: t('enter'),
				validations: [{rule: 'required'}],
				label: t('address_line_1'),
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'address_line_2',
				placeholder: t('enter'),
				label: t('address_line_2'),
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'p_o_box',
				placeholder: t('enter'),
				label: t('po_box'),
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'company_email',
				label: t('company_email'),
				placeholder: t('enter'),
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}, {rule: 'email'}]
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'email',
				label: t('login_email'),
				placeholder: t('enter'),
				disabled: true,
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}, {rule: 'email'}]
			}
		]
	};
	const visualInformationSchema: IEmployerProfileSection = {
		fields: [
			{
				inputType: INPUT_TYPE.FILE_UPLOAD,
				label: t('profile_picture'),
				name: 'profile_picture',
				fileInputType: FILE_INPUT_TYPE.DROPZONE,
				fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
				fileUploadIcon: <IconUser />,
				columnsSpan: {lg: 6},
				dropzoneProps: {
					maxSize: 5,
					deleteOnSubmit: true
				},
				accept: [MIME_TYPES.jpeg, MIME_TYPES.png, MIME_TYPES.webp, MIME_TYPES.avif],
				multiple: false,
				placeholder: t('drag_and_drop_or_browse'),
				description: t('file_upload_restrictions'),
				fileApiConfig: FILE_API_CONFIG,
				variant: 'default'
			} as InputSchema,
			{
				inputType: INPUT_TYPE.FILE_UPLOAD,
				label: t('cover_picture'),

				fileInputType: FILE_INPUT_TYPE.DROPZONE,
				fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
				columnsSpan: {lg: 6},
				name: 'cover_picture',
				placeholder: t('drag_and_drop_or_browse'),
				description: t('file_upload_restrictions'),
				dropzoneProps: {
					maxSize: 5,
					deleteOnSubmit: true
				},
				accept: [MIME_TYPES.jpeg, MIME_TYPES.png, MIME_TYPES.webp, MIME_TYPES.avif],
				multiple: false,
				fileApiConfig: FILE_API_CONFIG
			}
		]
	};

	return [generalInformationSchema, motherCompanyLocationSchema, contactInformationSchema, visualInformationSchema];
};
