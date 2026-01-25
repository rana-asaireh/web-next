import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, IkbWorkflowStepItem, InputSchema} from '@bloovo/web-core/ui';
import {
	IApproverData,
	IBuildApproverPayloadParams,
	IOrgImportUnit,
	IOrgLevel,
	IOrgUnit,
	IOrgUnitFormData,
	IOrgUnitPayload,
	IProcessedSchema
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {DATA_START_COL_INDEX, ORG_UNIT_APPROVER_FIELDS} from '@settings/_lib/constants/org-structure.constant';

export const formatOrgStructureLevels = ({
	levels,
	t
}: {
	levels?: IOrgLevel[];
	t: ITranslateFunction;
}): IkbWorkflowStepItem[] => {
	return (
		levels?.map((level, index) => ({
			_id: level._id || `level-${index}`,
			label: t('level'),
			subLabel: level.name
		})) || []
	);
};

/**
 * Extracts organization structure levels from a list of headers.
 *
 * It assumes that each level occupies two columns (typically EN/AR pairs) in the header array.
 * It iterates through the headers with a step of 2, cleaning the header name by removing
 * common language suffixes (e.g., "_en", " en", "(EN)", "(AR)") to derive a normalized level name.
 *
 * @param headers - An array of header strings from the imported data.
 * @returns An array of cleaned level names extracted from the headers.
 */
export const extractHeaders = ({headers}: {headers: (string | number)[]}): string[] => {
	const LANG_SUFFIX_REGEX = /(_en|_ar| en| ar|إنجليزي|عربي|\(\s*(EN|AR)\s*\))$/i;

	return headers
		.filter((_, i) => i % 2 === 0) // Take every other header (EN columns)
		.filter(Boolean)
		.map((header) => header.toString().replace(LANG_SUFFIX_REGEX, '').trim());
};

/**
 * Extracts organization unit data from a specific position in a row array.
 *
 * This helper function processes a row of data, looking for name pairs (English and Arabic)
 * based on the provided index. It assumes a structure where English and Arabic names are
 * adjacent in the row (e.g., index 0 corresponds to columns 0 and 1, index 1 to columns 2 and 3).
 *
 * @param row - An array of strings, numbers, or undefined values representing a row of data (e.g., from a CSV or spreadsheet).
 * @param index - The zero-based logical index of the unit to extract (internal index, not column index).
 * @returns An `IOrgImportUnit` object containing the name and translations if found, otherwise `null`.
 */
export const extractUnitData = ({
	row,
	index
}: {
	row: (string | number | undefined)[];
	index: number;
}): IOrgImportUnit | null => {
	const en = row[index * DATA_START_COL_INDEX];
	const ar = row[index * DATA_START_COL_INDEX + 1];

	if (en || ar) {
		return {
			name: (en || ar || '').toString(),
			translation: {
				EN: (en || '').toString(),
				AR: (ar || '').toString()
			}
		};
	}

	return null;
};

export const formatApproversToOptions = ({data}: {data?: unknown[]}): IKbOption[] =>
	((data as IAdminUserData[]) || []).map((admin: IAdminUserData) => ({
		label: admin.full_name,
		value: admin._id,
		id: admin._id
	}));

export const formatOrgLevelsToOptions = ({data}: {data?: unknown[]}): IKbOption[] =>
	((data as IOrgLevel[]) || []).map((level: IOrgLevel) => ({
		label: level.name,
		value: level._id,
		id: level._id
	}));

export const formatOrgUnitsToOptions = ({data}: {data?: unknown[]}): IKbOption[] =>
	((data as IOrgUnit[]) || []).map((unit: IOrgUnit) => ({
		label: unit.name,
		value: unit._id,
		id: unit._id
	}));

/**
 * Extracts the ID from a field that can be either a string ID or an object with _id property
 */
export const getFieldId = ({field}: {field: string | {_id: string} | null | undefined}): string | null => {
	if (!field) return null;

	return typeof field === 'object' ? field._id : field;
};

/**
 * Extracts IDs from an array of items that can be either string IDs or objects with _id property
 */
export const extractIds = ({items}: {items: (string | {_id: string})[] | undefined}): string[] => {
	return (items || []).map((item) => (typeof item === 'object' ? item._id : item));
};

/**
 * Extracts flat list of approver IDs from approver data structure
 */
export const extractApproverIds = ({approverData}: {approverData: IApproverData | undefined}): string[] => {
	return (approverData?.approvers || [])
		.flatMap((stage) => stage.admins || [])
		.map((admin) => (typeof admin === 'object' ? admin._id : admin));
};

/**
 * Extracts approver levels with order and admin IDs from approver data structure
 */
export const extractApproverLevels = ({
	approverData
}: {
	approverData: IApproverData | undefined;
}): {order: number; admins: string[]}[] => {
	return (approverData?.approvers || []).map((stage, index) => ({
		order: stage.order || index + 1,
		admins: (stage.admins || []).map((admin) => (typeof admin === 'object' ? admin._id : admin))
	}));
};

/**
 * Builds the approver payload structure for API submission
 */
export const buildApproverPayload = ({
	isMultiLevel,
	levels,
	singleLevelApprovers,
	counter
}: IBuildApproverPayloadParams): {
	approvers: {order: number; admins: string[]}[];
	multi_level: boolean;
	approversLevelsCounter: number;
} => {
	const approvers = isMultiLevel
		? levels.map((level, index) => ({order: index + 1, admins: extractIds({items: level.admins})}))
		: singleLevelApprovers.length
			? [{order: 1, admins: extractIds({items: singleLevelApprovers})}]
			: [];

	const approversLevelsCounter = isMultiLevel ? counter : singleLevelApprovers.length ? 1 : 0;

	return {
		approvers,
		multi_level: isMultiLevel,
		approversLevelsCounter
	};
};

export const orgUnitSchemas = ({schemas}: {schemas: InputSchema[]}): IProcessedSchema[] => {
	const multiLevelMap = new Map<string, InputSchema>();

	schemas.forEach((schema) => {
		if (schema.name.endsWith('_multi_level')) {
			const baseName = schema.name.replace('_multi_level', '');
			multiLevelMap.set(baseName, schema);
		}
	});

	return schemas
		.filter((schema) => !schema.name.endsWith('_multi_level'))
		.map((schema) => ({
			schema,
			multiLevelSchema: multiLevelMap.get(schema.name),
			isApproverField: ORG_UNIT_APPROVER_FIELDS.has(schema.name)
		}));
};

export const mapOrgUnitInitialValuesToFormData = ({
	initialValues
}: {
	initialValues: Partial<IOrgUnit>;
}): IOrgUnitFormData => {
	return {
		name: initialValues.name || '',
		name_ar: initialValues.translations?.AR?.name || '',
		level_id: getFieldId({field: initialValues.level}) || getFieldId({field: initialValues.level_id}) || '',
		parent_id: getFieldId({field: initialValues.parent}) || getFieldId({field: initialValues.parent_id}) || null,
		hiring_managers: extractIds({items: initialValues.hiring_managers || initialValues.hiringManagers}),
		business_partners: extractIds({items: initialValues.business_partners}),
		approvers: extractApproverIds({approverData: initialValues.approvers}),
		approvers_multi_level: !!initialValues.approvers?.multi_level,
		approvers_levels: extractApproverLevels({approverData: initialValues.approvers}),
		approvers_counter: initialValues.approvers?.multi_level ? initialValues.approvers?.approvers?.length || 0 : 0,
		job_vacancy_approvers: extractApproverIds({approverData: initialValues.job_vacancy_approvers}),
		job_vacancy_approvers_multi_level: !!initialValues.job_vacancy_approvers?.multi_level,
		job_vacancy_approvers_levels: extractApproverLevels({approverData: initialValues.job_vacancy_approvers}),
		job_vacancy_approvers_counter: initialValues.job_vacancy_approvers?.multi_level
			? initialValues.job_vacancy_approvers?.approvers?.length || 0
			: 0,
		offer_requisition_approvers: extractApproverIds({approverData: initialValues.offer_requisition_approvers}),
		offer_requisition_approvers_multi_level: !!initialValues.offer_requisition_approvers?.multi_level,
		offer_requisition_approvers_levels: extractApproverLevels({
			approverData: initialValues.offer_requisition_approvers
		}),
		offer_requisition_approvers_counter: initialValues.offer_requisition_approvers?.multi_level
			? initialValues.offer_requisition_approvers?.approvers?.length || 0
			: 0,
		can_assign_recruiter: !!initialValues.can_assign_recruiter
	};
};

export const mapOrgUnitFormDataToPayload = ({values}: {values: IOrgUnitFormData}): IOrgUnitPayload => {
	return {
		name: values.name || values.name_ar,
		level: values.level_id,
		parent: values.parent_id,
		hiring_managers: values.hiring_managers,
		hiringManagers: values.hiring_managers,
		business_partners: values.business_partners,
		approvers: buildApproverPayload({
			isMultiLevel: values.approvers_multi_level,
			levels: values.approvers_levels,
			singleLevelApprovers: values.approvers,
			counter: values.approvers_counter
		}),
		job_vacancy_approvers: buildApproverPayload({
			isMultiLevel: values.job_vacancy_approvers_multi_level,
			levels: values.job_vacancy_approvers_levels,
			singleLevelApprovers: values.job_vacancy_approvers,
			counter: values.job_vacancy_approvers_counter
		}),
		offer_requisition_approvers: buildApproverPayload({
			isMultiLevel: values.offer_requisition_approvers_multi_level,
			levels: values.offer_requisition_approvers_levels,
			singleLevelApprovers: values.offer_requisition_approvers,
			counter: values.offer_requisition_approvers_counter
		}),
		can_assign_recruiter: values.can_assign_recruiter,
		translations: {
			AR: {name: values.name_ar},
			EN: {name: values.name}
		}
	};
};
