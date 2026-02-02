import {IOrgUnitFormData} from '../models/org-structure/org-structure.interface';

export const DATA_START_COL_INDEX = 2;

export const LANG_SUFFIX_REGEX = /(_en|_ar| en| ar|إنجليزي|عربي|\(\s*(EN|AR)\s*\))$/i;

export const ORG_UNIT_APPROVER_FIELDS = new Set([
	'hiring_managers',
	'approvers',
	'job_vacancy_approvers',
	'offer_requisition_approvers',
	'business_partners'
]);

export const DEFAULT_ORG_UNIT_FORM_VALUES: IOrgUnitFormData = {
	name: '',
	name_ar: '',
	level_id: '',
	parent_id: null,
	hiring_managers: [],
	business_partners: [],
	approvers: [],
	approvers_multi_level: false,
	approvers_levels: [],
	approvers_counter: 0,
	job_vacancy_approvers: [],
	job_vacancy_approvers_multi_level: false,
	job_vacancy_approvers_levels: [],
	job_vacancy_approvers_counter: 0,
	offer_requisition_approvers: [],
	offer_requisition_approvers_multi_level: false,
	offer_requisition_approvers_levels: [],
	offer_requisition_approvers_counter: 0,
	can_assign_recruiter: false
};
