import {MIME_TYPES} from '@mantine/dropzone';
import {INPUT_TYPE, FILE_INPUT_TYPE, FILE_UPLOAD_CATEGORY} from '@bloovo/web-core/constants';
import {LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction, UserType} from '@bloovo/web-core/models';
import {IEmployerProfileSection} from '@users/_lib/models/account-settings.interface';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {IconUser} from '@tabler/icons-react';
import {Box} from '@mantine/core';

export const getUpdateEmployerProfileSchema = ({t}: {t: ITranslateFunction}): IEmployerProfileSection[] => {
	const generalInformationSchema: IEmployerProfileSection = {
		title: undefined,
		fields: [
			{
				inputType: INPUT_TYPE.TEXT,
				label: t('company_name'),
				name: 'company_name',
				placeholder: t('enter'),
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}],
				valuePath: 'company_name'
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				label: t('country'),
				name: 'company_country',
				placeholder: t('select'),
				valuePath: 'company_country',
				columnsSpan: {lg: 6},
				options: [],
				lookup: {
					key: LOOKUP_LINKS.COUNTRIES,
					type: 'job_seeker' as UserType
				},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				name: 'company_city',
				label: t('city'),
				valuePath: 'company_city',
				placeholder: t('select'),
				columnsSpan: {lg: 6},
				options: [],
				lookup: {
					key: LOOKUP_LINKS.CITIES,
					dependentKey: 'company_country',
					type: 'job_seeker' as UserType
				},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				name: 'company_sector',
				label: t('sector'),
				valuePath: 'company_sector',
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}],
				placeholder: t('select'),
				lookup: {
					key: LOOKUP_LINKS.SECTORS,
					type: 'job_post' as UserType
				},
				options: []
			},
			{
				inputType: INPUT_TYPE.DATE_PICKER,
				name: 'establishment_date',
				label: t('establishment_date'),
				placeholder: t('select'),
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}],
				valuePath: 'establishment_date'
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				name: 'company_type',
				label: t('company_type'),
				valuePath: 'company_type',
				placeholder: t('select'),
				columnsSpan: {lg: 6},
				options: [],
				lookup: {
					key: LOOKUP_LINKS.COMPANY_TYPES,
					type: 'employer' as UserType
				},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				name: 'company_classification',
				label: t('classification'),
				valuePath: 'company_classification',
				placeholder: t('select'),
				columnsSpan: {lg: 6},
				options: [],
				lookup: {
					key: LOOKUP_LINKS.COMPANY_CLASSIFICATIONS,
					type: 'employer' as 'Employer'
				},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				name: 'company_size',
				label: t('number_of_employees'),
				valuePath: 'company_size',
				placeholder: t('select'),
				validations: [{rule: 'required'}],
				lookup: {
					key: LOOKUP_LINKS.COMPANY_SIZES,
					type: 'employer' as 'Employer'
				},
				options: [],
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'cr_number',
				label: t('cr_number'),
				placeholder: t('enter'),
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}],
				valuePath: 'cr_number'
			},
			{
				inputType: INPUT_TYPE.URL,
				name: 'website_url',
				label: t('company_website_url'),
				placeholder: t('enter'),
				columnsSpan: {lg: 6},
				validations: [
					{
						rule: 'regex',
						value: /^(https?:\/\/)?(www\.)?[a-zA-Z0-9]+([a-zA-Z0-9-]*[a-zA-Z0-9]+)*\.[a-zA-Z]{2,}(\/.*)?$/
					}
				],
				valuePath: 'website_url'
			}
		]
	};

	const motherCompanyLocationSchema: IEmployerProfileSection = {
		title: t('mother_company_location'),
		fields: [
			{
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				label: t('country'),
				name: 'mother_company_country',
				placeholder: t('select'),
				valuePath: 'mother_company_location.mother_company_country',
				columnsSpan: {lg: 6},
				options: [],
				lookup: {
					key: LOOKUP_LINKS.COUNTRIES,
					type: 'job_seeker' as 'Employer'
				}
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				name: 'mother_company_city',
				label: t('city'),
				valuePath: 'mother_company_location.mother_company_city',
				placeholder: t('select'),
				columnsSpan: {lg: 6},
				options: [],
				lookup: {
					key: LOOKUP_LINKS.CITIES,
					dependentKey: 'mother_company_country',
					type: 'job_seeker' as UserType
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
				valuePath: 'first_name',
				placeholder: t('enter'),
				validations: [{rule: 'required'}],
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				label: t('last_name_of_contact_person'),
				valuePath: 'last_name',
				name: 'last_name',
				placeholder: t('enter'),
				validations: [{rule: 'required'}],
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.PHONE,
				label: t('phone_number'),
				name: 'phone_number',
				placeholder: '+971',
				valuePath: 'phone_number',
				validations: [{rule: 'required'}],
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'address_line_1',
				placeholder: t('enter'),
				valuePath: 'address_line_1',
				validations: [{rule: 'required'}],
				label: t('address_line_1'),
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'address_line_2',
				valuePath: 'address_line_2',
				placeholder: t('enter'),
				label: t('address_line_2'),
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'p_o_box',
				valuePath: 'p_o_box',
				placeholder: t('enter'),
				label: t('po_box'),
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'company_email',
				label: t('company_email_id'),
				placeholder: t('enter'),
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}, {rule: 'email'}],
				valuePath: 'company_email'
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'email',
				label: t('login_email'),
				placeholder: t('enter'),
				disabled: true,
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}, {rule: 'email'}],
				valuePath: 'email'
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
				columnsSpan: {lg: 6},
				dropzoneProps: {
					maxSize: 5,
					deleteOnSubmit: true
				},
				accept: [MIME_TYPES.jpeg, MIME_TYPES.png, MIME_TYPES.webp, MIME_TYPES.avif],
				multiple: false,
				placeholder: t('drag_and_drop_or_browse'),
				description: t('file_upload_restrictions'),
				valuePath: 'profile_picture',
				fileApiConfig: FILE_API_CONFIG
			},
			{
				inputType: INPUT_TYPE.FILE_UPLOAD,
				// label: t('cover_picture'),
				// label: (
				// 	<Stack justify="center" align="center" gap="sm">
				// 		<ThemeIcon size="xl" mb="xs" variant="transparent">
				// 			<IconUser />
				// 		</ThemeIcon>
				// 		{/* <Text c={LAYOUT_COLORS.SUB_HEADING} ta="center" fw="bold" size="sm">
				// 			{t('cover_picture')}
				// 		</Text> */}
				// 	</Stack>
				// ),,
				label: (
					<Box>
						<IconUser />{' '}
					</Box>
				),
				fileInputType: FILE_INPUT_TYPE.DROPZONE,
				// fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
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
				valuePath: 'cover_picture',
				fileApiConfig: FILE_API_CONFIG
			}
		]
	};

	return [generalInformationSchema, motherCompanyLocationSchema, contactInformationSchema, visualInformationSchema];
};
