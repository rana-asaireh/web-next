import {
	AGENCY_CANDIDATE_FIELDS_MAP_ARABIC,
	AGENCY_CANDIDATE_FIELDS_MAP_ENGLISH,
	FIELDS_MAP_ARABIC,
	FIELDS_MAP_ENGLISH,
	SPISICAL_FIELD_KEYS
} from '@agency/_lib/constants/constant';
import {formatDate} from '@bloovo/web-core/utils';
import {
	IAgencyCandidateFieldsMap,
	IBulkCVFieldsMap,
	IBulkCVObject
} from '@agency/_lib/models/agency-shared-jobs.interface';

export const getFieldsMap = ({
	isAgencyCandidateProtectedWorkFlow,
	isArabic
}: {
	isAgencyCandidateProtectedWorkFlow: boolean;
	isArabic: boolean;
}): IBulkCVFieldsMap | IAgencyCandidateFieldsMap => {
	if (isAgencyCandidateProtectedWorkFlow) {
		return isArabic ? AGENCY_CANDIDATE_FIELDS_MAP_ARABIC : AGENCY_CANDIDATE_FIELDS_MAP_ENGLISH;
	}

	return isArabic ? FIELDS_MAP_ARABIC : FIELDS_MAP_ENGLISH;
};
/**
 * Parse a single row from the Excel file
 */
export const parseRow = ({
	firstRow,
	row,
	jobPostId,
	isAgencyCandidateProtectedWorkFlow,
	isArabic,
	locale
}: {
	firstRow: {eachCell: (callback: (cell: {value: unknown}, columnNumber: number) => void) => void};
	row: {getCell: (index: number) => {text?: string; value?: unknown}};
	jobPostId?: string;
	isAgencyCandidateProtectedWorkFlow: boolean;
	isArabic: boolean;
	locale: string;
}): IBulkCVObject => {
	const newRow: IBulkCVObject = {};
	const fields = getFieldsMap({isAgencyCandidateProtectedWorkFlow, isArabic});

	Object.keys(fields).forEach((key) => {
		const fieldLabel = fields[key as keyof typeof fields];
		const cellData = getCellValue(firstRow, row, fieldLabel);
		const textValue = cellData?.text || undefined;

		if (key === SPISICAL_FIELD_KEYS.JOB_POST) {
			newRow[key] = jobPostId;
		} else if (key === SPISICAL_FIELD_KEYS.CVS || key === SPISICAL_FIELD_KEYS.CERTIFICATE) {
			newRow[key as typeof SPISICAL_FIELD_KEYS.CVS | typeof SPISICAL_FIELD_KEYS.CERTIFICATE] = textValue
				?.split(',')
				.map((s) => s.trim());
		} else if (
			key === SPISICAL_FIELD_KEYS.DATE_OF_BIRTH ||
			key === SPISICAL_FIELD_KEYS.AVAILABILITY ||
			key === SPISICAL_FIELD_KEYS.VISA_EXPIRY_DATE
		) {
			const value = cellData?.value;
			(newRow as Record<string, string | undefined>)[key] = formatDate({
				dateString: value as string,
				locale
			});
		} else {
			(newRow as Record<string, string | undefined>)[key] = textValue;
		}
	});

	return newRow;
};
/**
 * Get cell value from row based on field mapping
 */
const getCellValue = (
	firstRow: {eachCell: (callback: (cell: {value: unknown}, columnNumber: number) => void) => void},
	row: {getCell: (index: number) => {text?: string; value?: unknown}},
	field: string
): {text?: string; value?: unknown} | undefined => {
	const columnIndex = getColumnIndex(field, firstRow);
	if (columnIndex === -1) return undefined;
	const cell = row.getCell(columnIndex);

	return {text: cell.text, value: cell.value};
};
/**
 * Get column index from header row
 */
const getColumnIndex = (
	key: string,
	firstRow: {eachCell: (callback: (cell: {value: unknown}, columnNumber: number) => void) => void}
): number => {
	let columnIndex = -1;
	firstRow.eachCell((cell: {value: unknown}, columnNumber: number) => {
		if (cell.value === key) {
			columnIndex = columnNumber;
		}
	});

	return columnIndex;
};
