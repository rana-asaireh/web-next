import {ITranslateFunction} from '@bloovo/web-core/models';
import {IkbWorkflowStepItem} from '@bloovo/web-core/ui';
import {IOrgImportUnit, IOrgLevel} from '@settings/_lib/models/org-structure/org-structure.interface';
import {DATA_START_COL_INDEX} from '@settings/_lib/constants/org-structure.constant';

export const formatOrgStructureLevels = ({
	levels,
	t
}: {
	levels?: IOrgLevel[];
	t: ITranslateFunction;
}): IkbWorkflowStepItem[] => {
	return (
		levels?.map((level, index) => ({
			_id: `${index}`,
			label: t('level'),
			subLabel: level.name
		})) || []
	);
};

const LANG_SUFFIX_REGEX = /(_en|_ar| en| ar|إنجليزي|عربي|\(\s*(EN|AR)\s*\))$/i;

/**
 * Removes language suffix from a header string to get the base level name.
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
