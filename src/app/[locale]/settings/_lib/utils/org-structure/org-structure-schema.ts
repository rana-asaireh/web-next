import {ITranslateFunction} from '@bloovo/web-core/models';
import {INPUT_TYPE, FILE_INPUT_TYPE, FILE_UPLOAD_CATEGORY} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {IMAGE_MIME_TYPES} from '@core-adapter/_lib/constant/general';
import {FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {
	JOB_VACANCY_REQUISITION_API_LINKS,
	ORG_STRUCTURE_API_LINKS,
	ORG_STRUCTURE_UNIT_API_LINKS
} from '@settings/_lib/constants/api';
import {
	IOrgLevel,
	IOrgStructure,
	IOrgUnit,
	IOrgUnitResponse
} from '@settings/_lib/models/org-structure/org-structure.interface';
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
			dropzoneProps: {
				maxSize: 10,
				deleteOnSubmit: true
			}
		}
	];
};

export const getOrgStructureNameEnSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		name: 'name',
		label: t('name_of_organization'),
		placeholder: t('enter'),
		validations: [{rule: 'required'}]
	};
};

export const getOrgStructureNameArSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.TEXT,
		name: 'name_ar',
		label: t('name_of_organization'),
		placeholder: t('enter')
	};
};

export const getOrgStructureLogoSchema = ({t, name = 'logo'}: {t: ITranslateFunction; name?: string}): InputSchema => {
	return {
		inputType: INPUT_TYPE.FILE_UPLOAD,
		name,
		label: t('logo'),
		accept: IMAGE_MIME_TYPES,
		fileApiConfig: FILE_API_CONFIG,
		fileInputType: FILE_INPUT_TYPE.DROPZONE,
		fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
		columnsSpan: 12,
		dropzoneProps: {
			maxSize: 3,
			deleteOnSubmit: true
		}
	};
};

export const getOrgStructureLogoArSchema = ({t}: {t: ITranslateFunction}): InputSchema => {
	return {
		inputType: INPUT_TYPE.FILE_UPLOAD,
		name: 'logo_ar',
		label: t('logo'),
		accept: IMAGE_MIME_TYPES,
		fileApiConfig: FILE_API_CONFIG,
		fileInputType: FILE_INPUT_TYPE.DROPZONE,
		fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
		columnsSpan: 12,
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

export const getOrgStructureLevelSchema = ({
	t,
	index,
	lang
}: {
	t: ITranslateFunction;
	index: number;
	lang: string;
}): InputSchema => {
	const isEnglish = lang === 'EN';
	const nameField = isEnglish ? 'name_en' : 'name_ar';

	return {
		inputType: INPUT_TYPE.TEXT,
		name: `levels.${index}.${nameField}`,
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
	selectedLevelId?: string;
	websiteSettings?: IWebsiteSettings;
}): InputSchema[] => {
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
				api: ORG_STRUCTURE_UNIT_API_LINKS.GET_UNIT_PARENTS(selectedLevelId ?? '')
			}
		});
	}

	if (websiteSettings?.enable_business_partner) {
		schemas.push({
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'business_partners',
			label: t('business_partners'),
			placeholder: t('select'),
			clearable: true,
			multiselect: true,
			searchable: true,
			SWRConfig,
			options: ({data}: {data?: unknown[]}) => formatApproversToOptions({data}),
			dropdownConfig: {
				api: `${JOB_VACANCY_REQUISITION_API_LINKS.APPROVERS}?limit=4000&org_structures=${orgId}`,
				searchTermKey: 'name'
			}
		});
	}

	const approverFields = [
		{name: 'hiring_managers', label: t('hiring_managers')},
		{
			name: 'approvers',
			label: t('approvers'),
			hasMultiLevel: websiteSettings?.enable_multi_level_approvals
		},
		{
			name: 'offer_requisition_approvers',
			label: t('offer_requisition_approvers'),
			hasMultiLevel:
				websiteSettings?.enable_multi_level_approvals && websiteSettings?.approver_cycle_for_offer_requisition
		},
		{
			name: 'job_vacancy_approvers',
			label: t('job_vacancy_approvers'),
			hasMultiLevel:
				websiteSettings?.enable_multi_level_approvals && websiteSettings?.job_vacancy_approver_cycle_enabled
		}
	];

	approverFields.forEach(({name, label, hasMultiLevel}) => {
		// Only render if it's hiring_managers (always) or the feature is enabled (implied by existence in list logic above)
		// Actually the array construction logic above blindly adds offer_req even if disabled? No, I need to check settings.
		// Original code:
		/*
		const approverFields = [
			{ name: 'hiring_managers', label: t('hiring_managers') },
			{ name: 'approvers', label: t('approvers') },
			{ name: 'job_vacancy_approvers', label: t('job_vacancy_approvers') }
		];
		*/
		// I'll stick to original filtering logic but enhanced.

		// For Offer Req and Job Vacancy, we should check if they are enabled before adding to schema.
		// The loop processes them all.

		// Skip if disabled
		if (name === 'offer_requisition_approvers' && !websiteSettings?.approver_cycle_for_offer_requisition) return;
		if (name === 'job_vacancy_approvers' && !websiteSettings?.job_vacancy_approver_cycle_enabled) return;

		if (hasMultiLevel) {
			schemas.push({
				inputType: INPUT_TYPE.SWITCH,
				name: `${name}_multi_level`,
				label: t('multi_approval'),
				columnsSpan: 12
			});
		}

		const useOrgIdInApi = name === 'hiring_managers';
		const apiUrl = useOrgIdInApi
			? `${JOB_VACANCY_REQUISITION_API_LINKS.APPROVERS}?limit=4000&org_structures=${orgId}`
			: `${JOB_VACANCY_REQUISITION_API_LINKS.APPROVERS}?limit=4000`;

		schemas.push({
			inputType: INPUT_TYPE.DROPDOWN,
			name,
			label,
			placeholder: t('select'),
			clearable: true,
			multiselect: true,
			searchable: true,
			SWRConfig,
			options: ({data}: {data?: unknown[]}) => {
				return formatApproversToOptions({data});
			},
			dropdownConfig: {
				api: apiUrl,
				searchTermKey: 'name'
			}
		});
	});

	if (websiteSettings?.can_assign_recruiter) {
		schemas.push({
			inputType: INPUT_TYPE.SWITCH,
			name: 'can_assign_recruiter',
			label: t('can_assign_recruiter')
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
