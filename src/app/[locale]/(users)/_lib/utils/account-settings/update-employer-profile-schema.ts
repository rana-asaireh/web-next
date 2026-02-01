import {MIME_TYPES} from '@mantine/dropzone';
import {INPUT_TYPE, FILE_INPUT_TYPE, FILE_UPLOAD_CATEGORY} from '@bloovo/web-core/constants';
import {LOOKUP_LINKS} from '@bloovo/web-core/inputs';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IEmployerProfileSection} from '@users/_lib/models/account-settings.interface';

export const getUpdateEmployerProfileSchema = ({t}: {t: ITranslateFunction}): IEmployerProfileSection[] => {
	const generalInformationSchema: IEmployerProfileSection = {
		title: t('general_information'),
		fields: [
			{
				inputType: INPUT_TYPE.TEXT,
				label: t('company_name_en'),
				name: 'companyNameEn',
				placeholder: t('enter'),
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}],
				valuePath: 'translations.EN.companyName'
			},
			{
				inputType: INPUT_TYPE.TEXT,
				label: t('company_name_ar'),
				name: 'companyNameAr',
				placeholder: t('enter'),
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}],
				valuePath: 'translations.AR.companyName'
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'email',
				label: t('email'),
				placeholder: t('enter'),
				disabled: true,
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}, {rule: 'email'}]
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				label: t('country'),
				name: 'country',
				placeholder: t('select'),
				valuePath: 'country',
				columnsSpan: {lg: 6},
				options: [],
				lookup: {
					key: LOOKUP_LINKS.COUNTRIES,
					type: 'Admin'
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
				columnsSpan: {lg: 6},
				options: [],
				lookup: {
					key: LOOKUP_LINKS.CITIES,
					dependentKey: 'country',
					type: 'Admin'
				},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.LOOKUP,
				SWRConfig,
				name: 'sector',
				label: t('sector'),
				valuePath: 'sector',
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}],
				placeholder: t('select'),
				lookup: {
					key: LOOKUP_LINKS.SECTORS,
					type: 'Admin'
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
				columnsSpan: {lg: 6},
				options: [],
				lookup: {
					key: LOOKUP_LINKS.COMPANY_TYPES,
					type: 'Admin'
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
					type: 'Admin'
				},
				options: [],
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'crNumber',
				label: t('cr_number'),
				placeholder: t('enter'),
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}]
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'companyEmail',
				label: t('company_email_id'),
				placeholder: t('enter'),
				columnsSpan: {lg: 6},
				validations: [{rule: 'required'}, {rule: 'email'}]
			},
			{
				inputType: INPUT_TYPE.URL,
				name: 'website',
				label: t('website'),
				placeholder: t('enter'),
				columnsSpan: {lg: 6}
			}
		]
	};

	const contactInformationSchema: IEmployerProfileSection = {
		title: t('contact_information'),
		fields: [
			{
				inputType: INPUT_TYPE.TEXT,
				label: t('first_name_of_contact_person'),
				name: 'firstNameOfContactPerson',
				valuePath: 'contactInfo.firstNameOfContactPerson',
				placeholder: t('enter'),
				validations: [{rule: 'required'}],
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				label: t('last_name_of_contact_person'),
				valuePath: 'contactInfo.lastNameOfContactPerson',
				name: 'lastNameOfContactPerson',
				placeholder: t('enter'),
				validations: [{rule: 'required'}],
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.PHONE,
				label: t('phone_number'),
				name: 'phoneNumber',
				placeholder: '+971',
				valuePath: 'contactInfo.phoneNumber',
				validations: [{rule: 'required'}],
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'addressLine1',
				placeholder: t('enter'),
				valuePath: 'contactInfo.addressLine1',
				validations: [{rule: 'required'}],
				label: t('address_line_1'),
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'addressLine2',
				valuePath: 'contactInfo.addressLine2',
				placeholder: t('enter'),
				label: t('address_line_2'),
				columnsSpan: {lg: 6}
			},
			{
				inputType: INPUT_TYPE.TEXT,
				name: 'poBox',
				valuePath: 'contactInfo.poBox',
				placeholder: t('enter'),
				label: t('po_box'),
				columnsSpan: {lg: 6}
			}
		]
	};
	const aboutCompanySchema: IEmployerProfileSection = {
		fields: [
			{
				inputType: INPUT_TYPE.TEXT_AREA,
				name: 'aboutCompanyEn',
				minRows: 6,
				placeholder: t('enter'),
				maxCharacter: 1024,
				showCounter: true,
				validations: [{rule: 'max', value: 1024}],
				columnsSpan: {lg: 6},
				valuePath: 'translations.EN.aboutCompany',
				label: t('about_our_company_en')
			},
			{
				inputType: INPUT_TYPE.TEXT_AREA,
				name: 'aboutCompanyAr',
				minRows: 6,
				placeholder: t('enter'),
				maxCharacter: 1024,
				showCounter: true,
				validations: [{rule: 'max', value: 1024}],
				columnsSpan: {lg: 6},
				valuePath: 'translations.AR.aboutCompany',
				label: t('about_our_company_ar')
			}
		]
	};
	const visualInformationSchema: IEmployerProfileSection = {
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

	return [generalInformationSchema, contactInformationSchema, aboutCompanySchema, visualInformationSchema];
};
