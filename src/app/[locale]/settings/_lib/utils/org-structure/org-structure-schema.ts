import {ITranslateFunction} from '@bloovo/web-core/models';
import {INPUT_TYPE, FILE_INPUT_TYPE, FILE_UPLOAD_CATEGORY} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';
import {MIME_TYPES} from '@mantine/dropzone';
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

export const getOrgStructureNameSchema = ({
	t,
	lang,
	defaultLangAbbr
}: {
	t: ITranslateFunction;
	lang: string;
	defaultLangAbbr: string | undefined;
}): InputSchema => {
	const isDefaultLang = lang?.toUpperCase() === defaultLangAbbr?.toUpperCase();

	return {
		inputType: INPUT_TYPE.TEXT,
		name: `translations.${lang}.name`,
		label: t('name_of_organization'),
		placeholder: t('enter'),
		isRequired: isDefaultLang,
		validations: isDefaultLang ? [{rule: 'required'}] : []
	};
};

export const getOrgStructureLogoSchema = ({t, lang}: {t: ITranslateFunction; lang: string}): InputSchema => {
	return {
		inputType: INPUT_TYPE.FILE_UPLOAD,
		name: `logoTranslations.${lang}`,
		label: t('logo'),
		accept: [MIME_TYPES.jpeg, MIME_TYPES.png, 'image/jfif', 'image/jpg'],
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

export const getOrgStructureLevelSchema = ({t, index}: {t: ITranslateFunction; index: number}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		name: `levels.${index}.name`,
		label: `${t('level')} ${index + 1}`,
		placeholder: t('enter'),
		validations: [{rule: 'required'}],
		isDebounced: true
	};
};

export const getOrgStructureLevelsArraySchema = ({
	t,
	name = 'levels',
	counterName = 'orgLevelsCounter',
	formSchemaName = false
}: {
	t: ITranslateFunction;
	name?: string;
	counterName?: string;
	formSchemaName?: boolean;
}): InputSchema => {
	const levelSchema = getOrgStructureLevelSchema({t, index: 0});

	return {
		inputType: INPUT_TYPE.COMPOSITE,
		name,
		children: [
			{
				...levelSchema,
				name: formSchemaName ? 'name' : levelSchema.name
			},
			{name: counterName, inputType: INPUT_TYPE.NUMBER}
		]
	};
};

import {getApproversArraySchema} from '../dynamic-levels-form/multi-selection-dropdown-approvers/multi-selection-dropdown-approvers-schema';

export const getOrgUnitMainSchema = ({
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
	const {enable_business_partner, filter_by_org} = websiteSettings || {};

	const baseAdminApiUrl = ORG_STRUCTURE_API_LINKS.GET_ORG_APPROVERS;
	const adminApiListUrl = filter_by_org ? `${baseAdminApiUrl}&org_structures=${orgId}` : baseAdminApiUrl;

	const schemas: InputSchema[] = [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'level_id',
			label: t('levels'),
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

	schemas.push({
		inputType: INPUT_TYPE.DROPDOWN,
		name: 'hiring_managers',
		label: `${t('hiring_managers')} ${t('you_can_select_multiple')}`,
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

	if (enable_business_partner) {
		schemas.push({
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'business_partners',
			label: `${t('business_partners')} ${t('you_can_select_multiple')}`,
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

	return schemas;
};

export const getOrgUnitApproverSchemas = ({
	t,
	orgId,
	websiteSettings
}: {
	t: ITranslateFunction;
	orgId: string;
	websiteSettings?: IWebsiteSettings;
}): InputSchema[] => {
	const {
		filter_by_org,
		enable_multi_level_approvals,
		approver_cycle_for_offer_requisition,
		job_vacancy_approver_cycle_enabled
	} = websiteSettings || {};

	const baseAdminApiUrl = ORG_STRUCTURE_API_LINKS.GET_ORG_APPROVERS;
	const adminApiListUrl = filter_by_org ? `${baseAdminApiUrl}&org_structures=${orgId}` : baseAdminApiUrl;

	const schemas: InputSchema[] = [];

	if (enable_multi_level_approvals) {
		schemas.push(
			{
				inputType: INPUT_TYPE.SWITCH,
				name: 'approvers_multi_level',
				label: t('multi_approval')
			},
			{
				inputType: INPUT_TYPE.DROPDOWN,
				name: 'approvers',
				label: t('approvers'),
				placeholder: t('select'),
				clearable: true,
				multiselect: true,
				searchable: true,
				SWRConfig,
				options: ({data}) => formatApproversToOptions({data}),
				dropdownConfig: {
					api: adminApiListUrl,
					searchTermKey: 'name'
				}
			},
			getApproversArraySchema({
				t,
				name: 'approvers_levels',
				counterName: 'approvers_counter',
				dropdownConfig: {
					api: adminApiListUrl,
					searchTermKey: 'name'
				},
				formSchemaName: true
			})
		);
	}

	if (enable_multi_level_approvals && job_vacancy_approver_cycle_enabled) {
		schemas.push(
			{
				inputType: INPUT_TYPE.SWITCH,
				name: 'job_vacancy_approvers_multi_level',
				label: t('multi_approval')
			},
			{
				inputType: INPUT_TYPE.DROPDOWN,
				name: 'job_vacancy_approvers',
				label: t('job_vacancy_approvers'),
				placeholder: t('select'),
				clearable: true,
				multiselect: true,
				searchable: true,
				SWRConfig,
				options: ({data}) => formatApproversToOptions({data}),
				dropdownConfig: {
					api: adminApiListUrl,
					searchTermKey: 'name'
				}
			},
			getApproversArraySchema({
				t,
				name: 'job_vacancy_approvers_levels',
				counterName: 'job_vacancy_approvers_counter',
				dropdownConfig: {
					api: adminApiListUrl,
					searchTermKey: 'name'
				},
				formSchemaName: true
			})
		);
	}

	if (enable_multi_level_approvals && approver_cycle_for_offer_requisition) {
		schemas.push(
			{
				inputType: INPUT_TYPE.SWITCH,
				name: 'offer_requisition_approvers_multi_level',
				label: t('multi_approval')
			},
			{
				inputType: INPUT_TYPE.DROPDOWN,
				name: 'offer_requisition_approvers',
				label: t('offer_requisition_approvers'),
				placeholder: t('select'),
				clearable: true,
				multiselect: true,
				searchable: true,
				SWRConfig,
				options: ({data}) => formatApproversToOptions({data}),
				dropdownConfig: {
					api: adminApiListUrl,
					searchTermKey: 'name'
				}
			},
			getApproversArraySchema({
				t,
				name: 'offer_requisition_approvers_levels',
				counterName: 'offer_requisition_approvers_counter',
				dropdownConfig: {
					api: adminApiListUrl,
					searchTermKey: 'name'
				},
				formSchemaName: true
			})
		);
	}

	return schemas;
};

export const getOrgUnitRecruiterSchema = ({
	t,
	websiteSettings
}: {
	t: ITranslateFunction;
	websiteSettings?: IWebsiteSettings;
}): InputSchema | null => {
	const {can_assign_recruiter} = websiteSettings || {};

	if (!can_assign_recruiter) return null;

	return {
		inputType: INPUT_TYPE.SWITCH,
		name: 'can_assign_recruiter',
		label: t('can_assign_recruiter')
	};
};

export const getOrgUnitFormSchema = (params: {
	t: ITranslateFunction;
	orgId: string;
	showParent?: boolean;
	selectedLevelId: string;
	websiteSettings?: IWebsiteSettings;
}): {mainSchema: InputSchema[]; approverSchemas: InputSchema[]; recruiterSchema: InputSchema[]} => {
	const mainSchema = getOrgUnitMainSchema(params);
	const approverSchemas = getOrgUnitApproverSchemas(params);
	const recruiterSchema = getOrgUnitRecruiterSchema(params);

	return {
		mainSchema,
		approverSchemas,
		recruiterSchema: recruiterSchema ? [recruiterSchema] : []
	};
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
		label: `${t('approver')} ${index + 1} ${t('you_can_select_multiple')}`,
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
