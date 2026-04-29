import {IAdminUserData} from '@users/_lib/models/user-data.interface';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {DATA_START_COL_INDEX, LANG_SUFFIX_REGEX} from '@settings/_lib/constants/org-structure.constant';
import {ILanguage} from '@settings/_lib/models/language';
import {IKbOption, IkbWorkflowStepItem, IKbTab} from '@bloovo/web-core/ui';
import {
	IApproverData,
	IBuildApproverPayloadParams,
	IOrgImportUnit,
	IOrgLevel,
	IOrgStructure,
	IOrgUnit,
	IOrgUnitFormData,
	IOrgUnitPayload,
	IOrgStructureFormData,
	IOrgStructurePayload
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {isNullable} from '@bloovo/web-core/utils';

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
 * @example
 * cleanHeaderName({header: 'Department_en'}); // returns 'Department'
 * cleanHeaderName({header: 'Unit (AR)'}); // returns 'Unit'
 * @param header - The header string to clean.
 * @returns The cleaned base name without language suffix.
 */
export const cleanHeaderName = ({header}: {header: string | number}): string => {
	return header.toString().replace(LANG_SUFFIX_REGEX, '').trim();
};

/**
 * Validates that the header array has proper paired structure.
 * Rules:
 * - Headers must come in pairs (even total count)
 * - Each pair must have the same base name (only language suffix differs)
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
 * It assumes that each level occupies two columns (typically EN/AR pairs) in the header array.
 * It iterates through the headers with a step of 2, cleaning the header name by removing
 * common language suffixes (e.g., "_en", " en", "(EN)", "(AR)") to derive a normalized level name.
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
 * This helper function processes a row of data, looking for name pairs (English and Arabic)
 * based on the provided index. It assumes a structure where English and Arabic names are
 * adjacent in the row (e.g., index 0 corresponds to columns 0 and 1, index 1 to columns 2 and 3).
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
	if (lastIndexWithData === -1) return null;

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

export const getOrgStructureMultiTabsTranslationsDefaults = ({
	languages,
	translations,
	logoTranslations
}: {
	languages?: ILanguage[];
	translations?: Record<string, {name: string}>;
	logoTranslations?: Record<string, string>;
}): {
	translations: Record<string, {name: string}>;
	logoTranslations: Record<string, string>;
} => {
	return {
		translations: Object.fromEntries(
			(languages || []).map((lang) => [lang.abbreviation, {name: translations?.[lang.abbreviation]?.name || ''}])
		),
		logoTranslations: Object.fromEntries(
			(languages || []).map((lang) => [lang.abbreviation, logoTranslations?.[lang.abbreviation] || ''])
		)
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
	const {translations, logoTranslations, levels, orgLevelsCounter} = data;
	const defaultLang = defaultLangAbbr ?? 'EN';
	const defaultTranslation = translations[defaultLang] ?? Object.values(translations)[0];
	const rootName = defaultTranslation?.name ?? '';
	const defaultLogo = logoTranslations[defaultLang] ?? logoKey ?? '';
	const logoTranslationsObj = {
		...logoTranslations,
		[defaultLang]: logoTranslations[defaultLang] ?? defaultLogo
	};

	return {
		name: rootName,
		orgLevelsCounter: orgLevelsCounter,
		levels: levels.map((level, index) => ({
			name: level.name,
			order: index + 1,
			...(level.id && {id: level.id})
		})),
		logo: {
			logo: defaultLogo,
			translations: logoTranslationsObj
		},
		main: false,
		translations: translations
	};
};

export const mapOrgStructureToFormData = ({
	org,
	languages
}: {
	org?: IOrgStructure;
	languages?: ILanguage[];
}): Partial<IOrgStructureFormData> => {
	const {translations, logoTranslations} = getOrgStructureMultiTabsTranslationsDefaults({
		languages,
		translations: org?.translations as Record<string, {name: string}>,
		logoTranslations: org?.logo?.translations
	});

	return {
		translations,
		logoTranslations,
		orgLevelsCounter: org?.levels?.length ?? 1,
		levels: org?.levels?.map((level: IOrgLevel) => ({
			name: level.name,
			id: level._id
		})) ?? [{name: ''}]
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
export const formatOrgUnitApprovers = ({
	detail,
	isApproversDisplay = false
}: {
	detail: unknown;
	isApproversDisplay?: boolean;
}): string[] => {
	if (typeof detail === 'object' && !isNullable({value: detail})) {
		const detailObj = detail as {admins?: IAdminUserData[]; full_name?: string; name?: string};

		if (isApproversDisplay && detailObj.admins) {
			return detailObj.admins.map((admin: IAdminUserData) => admin.full_name);
		}

		return [detailObj.full_name ?? detailObj.name ?? ''];
	}

	return [String(detail)];
};
export const extractApproverIds = ({approverData}: {approverData: IApproverData | undefined}): string[] => {
	return (approverData?.approvers || []).flatMap((stage) => stage.admins?.map((admin) => admin._id) || []);
};
export const extractApproverLevels = ({
	approverData
}: {
	approverData: IApproverData | undefined;
}): {order: number; admins: string[]}[] => {
	return (approverData?.approvers || []).map((stage, index) => ({
		order: stage.order || index + 1,
		admins: stage.admins?.map((admin) => admin._id) || []
	}));
};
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
		? levels.map((level, index) => ({
				order: level.order || index + 1,
				admins: level.admins
			}))
		: singleLevelApprovers.length
			? [{order: 1, admins: singleLevelApprovers}]
			: [];
	const approversLevelsCounter = isMultiLevel ? counter : singleLevelApprovers.length ? 1 : 0;

	return {
		approvers,
		multi_level: isMultiLevel,
		approversLevelsCounter
	};
};
export const mapOrgUnitInitialValuesToFormData = ({
	initialValues: {
		name,
		translations,
		level,
		parent,
		hiring_managers,
		business_partners,
		approvers,
		job_vacancy_approvers,
		offer_requisition_approvers,
		can_assign_recruiter
	},
	isMultiLevelApproversEnabled = false
}: {
	initialValues: Partial<IOrgUnit>;
	isMultiLevelApproversEnabled: boolean;
}): IOrgUnitFormData => {
	return {
		name: name || '',
		name_ar: translations?.AR?.name || '',
		level_id: level || '',
		parent_id: parent || null,
		hiring_managers: hiring_managers?.map((hiringManager) => hiringManager._id) || [],
		business_partners: business_partners?.map((businessPartner) => businessPartner._id) || [],
		approvers: extractApproverIds({approverData: approvers}),
		approvers_multi_level: isMultiLevelApproversEnabled && !!approvers?.multi_level,
		approvers_levels: extractApproverLevels({approverData: approvers}),
		approvers_counter:
			isMultiLevelApproversEnabled && approvers?.multi_level ? approvers?.approvers?.length || 0 : 0,
		job_vacancy_approvers: extractApproverIds({approverData: job_vacancy_approvers}),
		job_vacancy_approvers_multi_level: isMultiLevelApproversEnabled && !!job_vacancy_approvers?.multi_level,
		job_vacancy_approvers_levels: extractApproverLevels({approverData: job_vacancy_approvers}),
		job_vacancy_approvers_counter:
			isMultiLevelApproversEnabled && job_vacancy_approvers?.multi_level
				? job_vacancy_approvers?.approvers?.length || 0
				: 0,
		offer_requisition_approvers: extractApproverIds({approverData: offer_requisition_approvers}),
		offer_requisition_approvers_multi_level:
			isMultiLevelApproversEnabled && !!offer_requisition_approvers?.multi_level,
		offer_requisition_approvers_levels: extractApproverLevels({
			approverData: offer_requisition_approvers
		}),
		offer_requisition_approvers_counter:
			isMultiLevelApproversEnabled && offer_requisition_approvers?.multi_level
				? offer_requisition_approvers?.approvers?.length || 0
				: 0,
		can_assign_recruiter: !!can_assign_recruiter
	};
};
export const mapOrgUnitFormDataToPayload = ({
	values: {
		name,
		name_ar,
		level_id,
		parent_id,
		hiring_managers,
		business_partners,
		approvers,
		approvers_multi_level,
		approvers_levels,
		approvers_counter,
		job_vacancy_approvers,
		job_vacancy_approvers_multi_level,
		job_vacancy_approvers_levels,
		job_vacancy_approvers_counter,
		offer_requisition_approvers,
		offer_requisition_approvers_multi_level,
		offer_requisition_approvers_levels,
		offer_requisition_approvers_counter,
		can_assign_recruiter
	}
}: {
	values: IOrgUnitFormData;
}): IOrgUnitPayload => {
	return {
		name: name || name_ar,
		level: level_id,
		parent: parent_id,
		hiring_managers,
		hiringManagers: hiring_managers,
		business_partners,
		approvers: buildApproverPayload({
			isMultiLevel: approvers_multi_level,
			levels: approvers_levels,
			singleLevelApprovers: approvers,
			counter: approvers_counter
		}),
		job_vacancy_approvers: buildApproverPayload({
			isMultiLevel: job_vacancy_approvers_multi_level,
			levels: job_vacancy_approvers_levels,
			singleLevelApprovers: job_vacancy_approvers,
			counter: job_vacancy_approvers_counter
		}),
		offer_requisition_approvers: buildApproverPayload({
			isMultiLevel: offer_requisition_approvers_multi_level,
			levels: offer_requisition_approvers_levels,
			singleLevelApprovers: offer_requisition_approvers,
			counter: offer_requisition_approvers_counter
		}),
		can_assign_recruiter,
		translations: {
			AR: {name: name_ar},
			EN: {name: name}
		}
	};
};
