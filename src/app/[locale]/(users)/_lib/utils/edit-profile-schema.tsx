import {MIME_TYPES} from '@mantine/dropzone';
import * as react from 'react';
import {Text} from '@mantine/core';
import {
	Icon,
	IconBrandFacebook,
	IconBrandInstagram,
	IconBrandLinkedin,
	IconBrandX,
	IconProps
} from '@tabler/icons-react';
import {
	INPUT_TYPE,
	FILE_INPUT_TYPE,
	FILE_UPLOAD_CATEGORY,
	SOCIAL_MEDIA_URL_VALIDATION
} from '@bloovo/web-core/constants';
import {LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {InputSchema} from '@bloovo/web-core/ui';
import {UserType} from '@bloovo/web-core/models';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getEditProfileInputSchema = ({
	t,
	lookupType
}: {
	t: (_key: string) => string;
	lookupType: UserType;
}): [
	{title: string; fields: InputSchema[]},
	{title: string; fields: InputSchema[]},
	{title?: string; fields: InputSchema[]},
	{title: string; fields: InputSchema[]}
] => {
	const profileGeneralInformationSchema: {
		title: string;
		fields: InputSchema[];
	} = {
		title: t('general_information'),
		fields: [
			{
				inputType: INPUT_TYPE.TEXT,
				label: t('company_name_en'),
				name: 'companyNameEn',
				placeholder: t('enter'),
				columnsSpan: {lg: 3},
				validations: [{rule: 'required'}],
				valuePath: 'translations.EN.companyName'
			},
			{
				inputType: INPUT_TYPE.TEXT,
				label: t('company_name_ar'),
				name: 'companyNameAr',
				placeholder: t('enter'),
				columnsSpan: {lg: 3},
				validations: [{rule: 'required'}],
				valuePath: 'translations.AR.companyName'
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'email',
				label: t('email'),
				placeholder: t('enter'),
				disabled: true,
				columnsSpan: {lg: 3},
				validations: [{rule: 'required'}, {rule: 'email'}]
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				label: t('country'),
				name: 'country',
				placeholder: t('select'),
				valuePath: 'country',
				columnsSpan: {lg: 3},
				options: [],
				lookup: {
					key: LOOKUP_LINKS.COUNTRIES,
					type: lookupType
				},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				name: 'city',
				label: t('city'),
				valuePath: 'city',
				placeholder: t('select'),
				columnsSpan: {lg: 3},
				options: [],
				lookup: {
					key: LOOKUP_LINKS.CITIES,
					dependentKey: 'country',
					type: lookupType
				},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				name: 'sector',
				label: t('sector'),
				valuePath: 'sector',
				columnsSpan: {lg: 3},
				validations: [{rule: 'required'}],
				placeholder: t('select'),
				lookup: {
					key: LOOKUP_LINKS.SECTORS,
					type: lookupType
				},
				options: []
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				name: 'companyType',
				label: t('type'),
				valuePath: 'companyType',
				placeholder: t('select'),
				columnsSpan: {lg: 3},
				options: [],
				lookup: {
					key: LOOKUP_LINKS.COMPANY_TYPES,
					type: lookupType
				},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				name: 'numberOfEmployees',
				label: t('number_of_employees'),
				valuePath: 'numberOfEmployees',
				placeholder: t('select'),
				validations: [{rule: 'required'}],
				lookup: {
					key: LOOKUP_LINKS.COMPANY_SIZES,
					type: lookupType
				},
				options: [],
				columnsSpan: {lg: 3}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'crNumber',
				label: t('cr_number'),
				placeholder: t('enter'),

				columnsSpan: {lg: 3},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'companyEmail',
				label: t('company_email_id'),
				placeholder: t('enter'),
				columnsSpan: {lg: 3},
				validations: [{rule: 'required'}, {rule: 'email'}]
			},
			{
				inputType: INPUT_TYPE.URL,
				name: 'website',
				label: t('website'),
				placeholder: t('enter'),
				columnsSpan: {lg: 3}
			}
		]
	};
	const profileContactInformationSchema: {
		title: string;
		fields: InputSchema[];
	} = {
		title: t('contact_information'),
		fields: [
			{
				inputType: INPUT_TYPE.TEXT,
				label: t('first_name_of_contact_person'),
				name: 'firstNameOfContactPerson',
				valuePath: 'contactInfo.firstNameOfContactPerson',
				placeholder: t('enter'),
				validations: [{rule: 'required'}],
				columnsSpan: {lg: 3}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				label: t('last_name_of_contact_person'),
				valuePath: 'contactInfo.lastNameOfContactPerson',
				name: 'lastNameOfContactPerson',
				placeholder: t('enter'),
				validations: [{rule: 'required'}],
				columnsSpan: {lg: 3}
			},
			{
				inputType: INPUT_TYPE.PHONE,
				label: t('phone_number'),
				name: 'phoneNumber',
				placeholder: '+971',
				valuePath: 'contactInfo.phoneNumber',
				validations: [{rule: 'required'}],
				columnsSpan: {lg: 3}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'addressLine1',
				placeholder: t('enter'),
				valuePath: 'contactInfo.addressLine1',
				validations: [{rule: 'required'}],
				label: t('address_line_1'),
				columnsSpan: {lg: 3}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'addressLine2',
				valuePath: 'contactInfo.addressLine2',

				placeholder: t('enter'),
				label: t('address_line_2'),
				columnsSpan: {lg: 3}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'poBox',
				valuePath: 'contactInfo.poBox',
				placeholder: t('enter'),
				label: t('po_box'),
				columnsSpan: {lg: 3}
			}
		]
	};
	const aboutCompanySchema: {title?: string; fields: InputSchema[]} = {
		fields: [
			{
				inputType: INPUT_TYPE.TEXT_AREA,
				name: 'aboutCompanyEn',
				minRows: 12,
				placeholder: t('enter'),
				maxCharacter: 1024,
				showCounter: true,
				validations: [{rule: 'max', value: 1024}],
				columnsSpan: {lg: 6},
				valuePath: 'translations.EN.aboutCompany',
				label: (
					<Text fw="bold" mb="lg">
						{t('about_our_company_en')}
					</Text>
				)
			},
			{
				inputType: INPUT_TYPE.TEXT_AREA,
				name: 'aboutCompanyAr',
				minRows: 12,
				placeholder: t('enter'),
				maxCharacter: 1024,
				showCounter: true,
				validations: [{rule: 'max', value: 1024}],
				columnsSpan: {lg: 6},
				valuePath: 'translations.AR.aboutCompany',
				label: (
					<Text fw="bold" mb="lg">
						{t('about_our_company_ar')}
					</Text>
				)
			}
		]
	};

	const profileVisualInformationSchema: {
		title: string;
		fields: InputSchema[];
	} = {
		title: t('visual_information'),
		fields: [
			{
				inputType: INPUT_TYPE.FILE_UPLOAD,
				label: t('company_logo'),
				name: 'companyLogo',
				fileInputType: FILE_INPUT_TYPE.DROPZONE,
				fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
				columnsSpan: {lg: 6},
				dropzoneProps: {
					maxSize: 5,
					deleteOnSubmit: true
				},
				accept: [MIME_TYPES.jpeg, MIME_TYPES.png],
				multiple: false
			},
			{
				inputType: INPUT_TYPE.FILE_UPLOAD,
				label: t('cover_picture'),
				fileInputType: FILE_INPUT_TYPE.DROPZONE,
				fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
				columnsSpan: {lg: 6},
				name: 'coverPicture',
				placeholder: t('cover_picture'),
				dropzoneProps: {
					maxSize: 5,
					deleteOnSubmit: true
				},
				accept: [MIME_TYPES.jpeg, MIME_TYPES.png],
				multiple: false
			}
		]
	};

	return [
		profileGeneralInformationSchema,
		profileContactInformationSchema,
		aboutCompanySchema,
		profileVisualInformationSchema
	];
};

export const getSocialMediaInputSchema = ({
	t
}: {
	t: (_key: string) => string;
}): {
	icon: react.ForwardRefExoticComponent<
		IconProps & react.RefAttributes<Icon>
	>;
	field: InputSchema;
}[] => {
	return [
		{
			icon: IconBrandFacebook,
			field: {
				label: '',
				inputType: INPUT_TYPE.TEXT,
				valuePath: 'contactInfo.facebookUrl',
				placeholder: 'http://',
				name: 'facebookUrl',
				validations: [
					{
						rule: 'regex',
						value: SOCIAL_MEDIA_URL_VALIDATION.FACEBOOK,
						message: t('invalid_url')
					}
				]
			}
		},
		{
			icon: IconBrandInstagram,
			field: {
				label: '',
				inputType: INPUT_TYPE.TEXT,
				valuePath: 'contactInfo.instagramUrl',
				placeholder: 'http://',
				name: 'instagramUrl',
				validations: [
					{
						rule: 'regex',
						value: SOCIAL_MEDIA_URL_VALIDATION.INSTAGRAM,
						message: t('invalid_url')
					}
				]
			}
		},
		{
			icon: IconBrandX,
			field: {
				label: '',
				inputType: INPUT_TYPE.TEXT,
				valuePath: 'contactInfo.xUrl',
				placeholder: 'http://',
				name: 'xUrl',
				validations: [
					{
						rule: 'regex',
						value: SOCIAL_MEDIA_URL_VALIDATION.X,
						message: t('invalid_url')
					}
				]
			}
		},
		{
			icon: IconBrandLinkedin,
			field: {
				label: '',
				inputType: INPUT_TYPE.TEXT,
				valuePath: 'contactInfo.linkedinUrl',
				placeholder: 'http://',
				name: 'linkedinUrl',
				validations: [
					{
						rule: 'regex',
						value: SOCIAL_MEDIA_URL_VALIDATION.LINKEDIN,
						message: t('invalid_url')
					}
				]
			}
		}
	];
};

export const getAllInputSchema = ({
	schemas,
	socialMediaFormSchema
}: {
	schemas: {title?: string; fields: InputSchema[]}[];
	socialMediaFormSchema: {
		icon: react.ForwardRefExoticComponent<
			IconProps & react.RefAttributes<Icon>
		>;
		field: InputSchema;
	}[];
}): InputSchema[] => {
	return [
		...schemas[0].fields,
		...schemas[1].fields,
		...schemas[2].fields,
		...schemas[3].fields,
		socialMediaFormSchema[0].field,
		socialMediaFormSchema[1].field,
		socialMediaFormSchema[2].field,
		socialMediaFormSchema[3].field
	];
};
