import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	DATA_START_COL_INDEX,
	LANG_SUFFIX_REGEX,
	ORG_UNIT_APPROVER_FIELDS
} from '@settings/_lib/constants/org-structure.constant';
import {ILanguage} from '@settings/_lib/models/language';
import {IKbOption, IkbWorkflowStepItem, InputSchema, IKbTab} from '@bloovo/web-core/ui';
import {
	IApproverData,
	IBuildApproverPayloadParams,
	IOrgImportUnit,
	IOrgLevel,
	IOrgStructure,
	IOrgUnit,
	IOrgUnitFormData,
	IOrgUnitPayload,
	IProcessedSchema,
	IOrgStructureFormData,
	IOrgStructurePayload
} from '@settings/_lib/models/org-structure/org-structure.interface';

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
 * Removes language suffix from a header string to get the base level name.
 *
 * @example
 * cleanHeaderName({header: 'Department_en'}); // returns 'Department'
 * cleanHeaderName({header: 'Unit (AR)'}); // returns 'Unit'
 *
 * @param header - The header string to clean.
 * @returns The cleaned base name without language suffix.
 */
export const cleanHeaderName = ({header}: {header: string | number}): string => {
	return header.toString().replace(LANG_SUFFIX_REGEX, '').trim();
};

/**
 * Validates that the header array has proper paired structure.
 *
 * Rules:
 * - Headers must come in pairs (even total count)
 * - Each pair must have the same base name (only language suffix differs)
 *
 * @param headers - An array of header strings from the imported data.
 * @returns An object with isValid flag and optional error message with the mismatched pair index.
 */
export const validateHeaders = ({
	headers
}: {
	headers: (string | number)[];
}): {isValid: boolean; errorIndex?: number; expectedName?: string; actualName?: string} => {
	if (headers.length % 2 !== 0) {
		return {isValid: false, errorIndex: headers.length - 1};
	}

	for (let i = 0; i < headers.length; i += 2) {
		const enHeader = headers[i];
		const arHeader = headers[i + 1];

		if (!enHeader || !arHeader) {
			return {isValid: false, errorIndex: i};
		}

		const enBaseName = cleanHeaderName({header: enHeader});
		const arBaseName = cleanHeaderName({header: arHeader});

		if (enBaseName.toLowerCase() !== arBaseName.toLowerCase()) {
			return {
				isValid: false,
				errorIndex: i,
				expectedName: enBaseName,
				actualName: arBaseName
			};
		}
	}

	return {isValid: true};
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
	return headers
		.filter((_, i) => i % 2 === 0) // Take every other header (EN columns)
		.filter(Boolean)
		.map((header) => cleanHeaderName({header}));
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
			name: (en || '').toString(),
			translation: {
				EN: (en || '').toString(),
				AR: (ar || '').toString()
			}
		};
	}

	return null;
};

/**
 * Parses an Excel file and extracts all rows as a 2D array of cell values.
 *
 * @param file - The Excel file (File or Blob) to parse.
 * @param getArrayBufferFromInput - Function to convert file to ArrayBuffer.
 * @returns A promise that resolves to a 2D array of cell values.
 */
export const parseExcelFile = async ({
	file,
	getArrayBufferFromInput
}: {
	file: File | Blob;
	getArrayBufferFromInput: ({input}: {input: File}) => Promise<ArrayBuffer>;
}): Promise<(string | number)[][]> => {
	const ExcelJS = await import('exceljs');
	const workbook = new ExcelJS.Workbook();
	const buffer = await getArrayBufferFromInput({input: file as File});
	await workbook.xlsx.load(buffer);
	const worksheet = workbook.worksheets[0];

	const jsonData: (string | number)[][] = [];
	worksheet.eachRow((row: import('exceljs').Row) => {
		const rowValues = (row.values as (string | number)[]) || [];
		// ExcelJS values are 1-based (index 0 is empty/undefined).
		// We slice(1) to get a 0-based array of actual cell values.
		jsonData.push(rowValues.slice(1));
	});

	return jsonData;
};

/**
 * Builds a single row of IOrgImportUnit items from raw Excel row data.
 *
 * @param row - The raw row data from Excel.
 * @param levels - The extracted level names.
 * @returns An array of IOrgImportUnit or null if row is empty.
 */
const buildRowItems = ({
	row,
	levels
}: {
	row: (string | number | undefined)[];
	levels: string[];
}): IOrgImportUnit[] | null => {
	if (!row || row.length === 0) return null;

	const rowItems: IOrgImportUnit[] = [];
	let lastIndexWithData = -1;

	// Find the last index that has data
	for (let rowCell = levels.length - 1; rowCell >= 0; rowCell--) {
		const unitData = extractUnitData({row, index: rowCell});
		if (unitData) {
			lastIndexWithData = rowCell;
			break;
		}
	}

	// If no data was found, return null
	if (lastIndexWithData === -1) return null;

	// Fill rowItems up to lastIndexWithData
	for (let rowCell = 0; rowCell <= lastIndexWithData; rowCell++) {
		const unitData = extractUnitData({row, index: rowCell});
		if (unitData) {
			rowItems.push(unitData);
		} else {
			// Fill intermediate empty levels with empty strings
			rowItems.push({
				name: '',
				translation: {
					EN: '',
					AR: ''
				}
			});
		}
	}

	return rowItems;
};

/**
 * Transforms raw Excel data into the org structure bulk import payload format.
 *
 * @param data - The raw 2D array of Excel data.
 * @param orgName - The organization name in English.
 * @param orgNameAr - The organization name in Arabic.
 * @returns An object with isValid flag, optional payload, and optional error key.
 */
export const transformExcelDataToPayload = ({
	data,
	orgName,
	orgNameAr
}: {
	data: (string | number)[][];
	orgName: string;
	orgNameAr: string;
}): {
	isValid: boolean;
	payload?: {
		org_name: {
			name: string;
			translation: {
				EN: string;
				AR: string;
			};
		};
		rows: (string[] | IOrgImportUnit[])[];
	};
	errorKey?: string;
	errorParams?: Record<string, string>;
} => {
	if (!data || !data.length) {
		return {isValid: false, errorKey: 'imported_file_is_empty'};
	}

	const headers = data[0] as (string | number)[];

	// Validate that paired columns have matching base names
	const headerValidation = validateHeaders({headers});
	if (!headerValidation.isValid) {
		if (headerValidation.expectedName && headerValidation.actualName) {
			return {
				isValid: false,
				errorKey: 'header_mismatch_error',
				errorParams: {
					expected: headerValidation.expectedName,
					actual: headerValidation.actualName
				}
			};
		}

		return {isValid: false, errorKey: 'invalid_header_format'};
	}

	const levels = extractHeaders({headers});
	const rows: (string[] | IOrgImportUnit[])[] = [levels];

	for (let sheetRow = 1; sheetRow < data.length; sheetRow++) {
		const row = data[sheetRow] as (string | number | undefined)[];
		const rowItems = buildRowItems({row, levels});
		if (rowItems) {
			rows.push(rowItems);
		}
	}

	return {
		isValid: true,
		payload: {
			org_name: {
				name: orgName,
				translation: {
					EN: orgName,
					AR: orgNameAr
				}
			},
			rows
		}
	};
};

export const generateOrgStructurePayload = ({
	data,
	defaultLangAbbr,
	logoKey
}: {
	data: IOrgStructureFormData;
	defaultLangAbbr: string | undefined;
	logoKey: string | undefined;
}): IOrgStructurePayload => {
	const {name, name_ar, logo, logo_ar, levels, orgLevelsCounter} = data || {};
	const rootName = defaultLangAbbr === 'AR' ? name_ar : name;
	const logoAr = logo_ar || '';
	const logoEn = logo || logoAr || logoKey || '';

	return {
		name: rootName,
		orgLevelsCounter: orgLevelsCounter,
		levels: levels.map((level, index) => ({
			name: defaultLangAbbr === 'AR' ? level.name_ar : level.name_en,
			order: index + 1
		})),
		logo: {
			logo: logoEn,
			translations: {
				EN: logoEn,
				AR: logoAr
			}
		},
		main: false,
		translations: {
			AR: {name: name_ar},
			EN: {name}
		}
	};
};

export const mapOrgStructureToFormData = ({
	organization,
	logoKey
}: {
	organization: IOrgStructure;
	logoKey?: string;
}): IOrgStructureFormData => {
	const {translations, levels, logo, name} = organization;

	const englishName = translations?.EN?.name ?? name ?? '';
	const arabicName = translations?.AR?.name ?? '';

	const orgLevels = levels?.length ? levels : [{name: ''}];

	const logoEn = logo?.translations?.EN || logo?.logo || logoKey || '';
	const logoAr = logo?.translations?.AR || '';

	return {
		logo: logoEn,
		logo_ar: logoAr,
		name: englishName,
		name_ar: arabicName,
		orgLevelsCounter: orgLevels.length,
		levels: orgLevels.map((level: IOrgLevel | {name: string}) => ({
			name_en: level?.name || '',
			name_ar: level?.name || ''
		}))
	};
};

export const getLanguageTabs = ({languages}: {languages: ILanguage[]}): IKbTab[] => {
	return languages.map(({native_name, abbreviation}) => ({
		label: native_name,
		value: abbreviation
	}));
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
