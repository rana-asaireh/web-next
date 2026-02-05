import {ITranslateFunction} from '@bloovo/web-core/models';
import {INPUT_TYPE, FILE_INPUT_TYPE, FILE_UPLOAD_CATEGORY} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {IMAGE_MIME_TYPES} from '@core-adapter/_lib/constant/general';
import {FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {JOB_VACANCY_REQUISITION_API_LINKS, ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {
	IOrgLevel,
	IOrgStructure,
	IOrgUnit,
	IOrgUnitResponse
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {IAdminUserData, IRole} from '@users/_lib/models/user-data.interface';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';
import {formatApproversToOptions, formatOrgLevelsToOptions, formatOrgUnitsToOptions} from './org-structure';

export const getImportOrgStructureSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'org_name.name',
			label: t('org_name_en'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'org_name.name_ar',
			label: t('org_name_ar'),
			placeholder: t('enter')
		},
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			name: 'file',
			fileApiConfig: FILE_API_CONFIG_PUBLIC_BUCKET,
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
			accept: ['.xlsx', '.xls'],
			validations: [{rule: 'required'}],
			placeholder: t('enter'),
			dropzoneProps: {
				maxSize: 10,
				deleteOnSubmit: true
			}
		}
	];
};

export const getOrgStructureNameSchema = ({t, lang}: {t: ITranslateFunction; lang: string}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		name: `translations.${lang}.name`,
		label: t('name_of_organization'),
		placeholder: t('enter'),
		validations: lang === 'EN' ? [{rule: 'required'}] : []
	};
};

// getOrgStructureNameArSchema is removed in favor of getOrgStructureNameSchema

export const getOrgStructureLogoSchema = ({t, lang}: {t: ITranslateFunction; lang: string}): InputSchema => {
	return {
		inputType: INPUT_TYPE.FILE_UPLOAD,
		name: lang === 'EN' ? 'logo.logo' : `logo.translations.${lang}`,
		label: t('logo'),
		accept: IMAGE_MIME_TYPES,
		fileApiConfig: FILE_API_CONFIG,
		fileInputType: FILE_INPUT_TYPE.DROPZONE,
		fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
		columnsSpan: 12,
		placeholder: t('enter'),
		dropzoneProps: {
			maxSize: 3,
			deleteOnSubmit: true
		}
	};
};

// getOrgStructureLogoArSchema is removed in favor of getOrgStructureLogoSchema

export const getOrgStructureCounterSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.NUMBER,
		name: 'orgLevelsCounter',
		label: t('number_of_levels'),
		min: 1,
		validations: [{rule: 'required'}],
		isDebounced: true
	};
};

export const getOrgStructureLevelSchema = ({
	t,
	index,
	lang
}: {
	t: ITranslateFunction;
	index: number;
	lang: string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		name: `levels.${index}.translations.${lang}.name`,
		label: `${t('level')} ${index + 1}`,
		placeholder: t('enter'),
		validations: [{rule: 'required'}],
		isDebounced: true
	};
};

export const getOrgUnitFormSchema = ({
	t,
	orgId,
	showParent = true,
	selectedLevelId,
	websiteSettings
}: {
	t: ITranslateFunction;
	orgId: string;
	showParent?: boolean;
	selectedLevelId: string;
	websiteSettings?: IWebsiteSettings;
}): InputSchema[] => {
	const {enable_business_partner, can_assign_recruiter, filter_by_org} = websiteSettings || {};

	const baseAdminApiUrl = `${JOB_VACANCY_REQUISITION_API_LINKS.APPROVERS}?limit=4000&status=active`;
	const adminApiListUrl = filter_by_org ? `${baseAdminApiUrl}&org_structures=${orgId}` : baseAdminApiUrl;

	const schemas: InputSchema[] = [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'level_id',
			label: t('level'),
			placeholder: t('select'),
			validations: [{rule: 'required'}],
			options: ({data}) => formatOrgLevelsToOptions({data}),
			SWRConfig,
			dropdownConfig: {
				paginationCallBack: ({data}) => {
					return (data as IOrgStructure).levels as IOrgLevel[];
				},
				api: ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE_BY_ID(orgId)
			}
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'name_ar',
			label: t('unit_name_ar'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}]
		},
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'name',
			label: t('unit_name_en'),
			placeholder: t('enter'),
			validations: [{rule: 'required'}]
		}
	];

	if (showParent) {
		schemas.push({
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'parent_id',
			label: t('parent_unit'),
			placeholder: t('select'),
			clearable: true,
			searchable: true,
			validations: [{rule: 'required'}],
			SWRConfig,
			options: ({data}) => formatOrgUnitsToOptions({data}),
			dropdownConfig: {
				searchTermKey: 'name',
				paginationCallBack: ({data}) => {
					return (data as IOrgUnitResponse).units as IOrgUnit[];
				},
				api: ORG_STRUCTURE_API_LINKS.GET_UNIT_PARENTS(selectedLevelId ?? '')
			}
		});
	}

	if (enable_business_partner) {
		schemas.push({
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'business_partners',
			label: t('business_partners'),
			placeholder: t('select'),
			clearable: true,
			multiselect: true,
			searchable: true,
			SWRConfig,
			options: ({data}: {data?: unknown[]}) => {
				const admins = (data as IAdminUserData[]) || [];
				const businessPartners = admins.filter((admin) =>
					admin.roles?.some((role: IRole) => role.name === 'Business Partner')
				);

				return formatApproversToOptions({data: businessPartners});
			},
			dropdownConfig: {
				api: adminApiListUrl,
				searchTermKey: 'name'
			}
		});
	}

	schemas.push({
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'hiring_managers',
		label: t('hiring_managers'),
		placeholder: t('select'),
		clearable: true,
		multiselect: true,
		searchable: true,
		SWRConfig,
		options: ({data}: {data?: unknown[]}) => {
			const admins = (data as IAdminUserData[]) || [];
			const hiringManagers = admins.filter((admin) =>
				admin.roles?.some((role: IRole) => role.name === 'Hiring Manager')
			);

			return formatApproversToOptions({data: hiringManagers});
		},
		dropdownConfig: {
			api: adminApiListUrl,
			searchTermKey: 'name'
		}
	});

	if (can_assign_recruiter) {
		schemas.push({
			inputType: INPUT_TYPE.SWITCH,
			name: 'can_assign_recruiter',
			label: t('can_assign_recruiter'),
			placeholder: ''
		});
	}

	return schemas;
};

export const getExtraApproverLevelSchema = ({
	t,
	orgId,
	index,
	namePrefix = 'currentFinalApprovers'
}: {
	t: ITranslateFunction;
	orgId: string;
	index: number;
	namePrefix?: string;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.DROPDOWN,
		name: `${namePrefix}.${index}.admins`,
		label: `${t('approver')} ${index + 1}`,
		placeholder: t('select'),
		clearable: true,
		multiselect: true,
		searchable: true,
		validations: [{rule: 'required'}],
		SWRConfig,
		options: ({data}: {data?: unknown[]}) => {
			return formatApproversToOptions({data});
		},
		dropdownConfig: {
			api: `${JOB_VACANCY_REQUISITION_API_LINKS.APPROVERS}?limit=4000&org_structures=${orgId}`,
			searchTermKey: 'name'
		}
	};
};
