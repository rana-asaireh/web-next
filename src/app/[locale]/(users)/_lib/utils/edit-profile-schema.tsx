import {
	FILE_INPUT_TYPE,
	FILE_UPLOAD_CATEGORY,
	INPUT_TYPE
} from '@core/constants/inputs.constant';
import {InputSchema} from '@core/ui/components/models/input-base.type';
import {LOOKUP_LINKS} from '@core/ui/components/jb-inputs/jb-lookup/constants/api';
import {MIME_TYPES} from '@mantine/dropzone';
import * as react from 'react';
import {
	Icon,
	IconBrandFacebook,
	IconBrandInstagram,
	IconBrandLinkedin,
	IconBrandX,
	IconProps
} from '@tabler/icons-react';
import {SOCIAL_MEDIA_URL_VALIDATION} from '@/core/constants/validations.constant';

export const getEditProfileInputSchema = ({
	t
}: {
	t: (_key: string) => string;
}): [
	{title: string; fields: InputSchema[]},
	{title: string; fields: InputSchema[]},
	{title: string; fields: InputSchema[]},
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
				label: t('company_name'),
				name: 'companyName',
				placeholder: t('enter'),
				columnsSpan: {lg: 3},
				validations: [{rule: 'required'}]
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
				label: t('country'),
				name: 'country',
				placeholder: t('select'),
				valuePath: 'country',
				columnsSpan: {lg: 3},
				options: [],
				lookup: {
					key: LOOKUP_LINKS.COUNTRIES,
					type: 'Employer'
				},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				name: 'city',
				label: t('city'),
				valuePath: 'city',
				placeholder: t('select'),
				columnsSpan: {lg: 3},
				options: [],
				lookup: {
					key: LOOKUP_LINKS.CITIES,
					dependentKey: 'country',
					type: 'Employer'
				},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				name: 'sector',
				label: t('sector'),
				valuePath: 'sector',
				columnsSpan: {lg: 3},
				validations: [{rule: 'required'}],
				placeholder: t('select'),
				lookup: {
					key: LOOKUP_LINKS.SECTORS,
					type: 'Jobseeker'
				},
				options: []
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				name: 'companyType',
				label: t('type'),
				valuePath: 'companyType',
				placeholder: t('select'),
				columnsSpan: {lg: 3},
				options: [],
				lookup: {
					key: LOOKUP_LINKS.COMPANY_TYPES,
					type: 'Employer'
				},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				name: 'numberOfEmployees',
				label: t('number_of_employees'),
				valuePath: 'numberOfEmployees',
				placeholder: t('select'),
				validations: [{rule: 'required'}],
				lookup: {
					key: LOOKUP_LINKS.COMPANY_SIZES,
					type: 'Employer'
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
	const summarySchema: {title: string; fields: InputSchema[]} = {
		title: t('about_our_company'),
		fields: [
			{
				inputType: INPUT_TYPE.TEXT_AREA,
				name: 'aboutCompany',
				minRows: 12,
				placeholder: t('enter'),
				maxCharacter: 1024,
				showCounter: true,
				validations: [{rule: 'max', value: 1024}]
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
				accept: [MIME_TYPES.jpeg, MIME_TYPES.png]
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
				accept: [MIME_TYPES.jpeg, MIME_TYPES.png]
			}
		]
	};

	return [
		profileGeneralInformationSchema,
		profileContactInformationSchema,
		summarySchema,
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
	schemas: {title: string; fields: InputSchema[]}[];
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
