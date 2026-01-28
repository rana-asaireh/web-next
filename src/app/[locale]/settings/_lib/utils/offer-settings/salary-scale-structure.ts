import {getExcelCellTextValue} from '@core-adapter/_lib/utils/excel';
import {
	DATA_START_COL_INDEX,
	HEADER_ARABIC_MAPPING,
	HEADER_MAPPING
} from '@settings/_lib/constants/offer-settings.constant';

export const extractHeaders = (values: unknown[]): string[] => {
	return values.slice(2).map((cell) => getExcelCellTextValue({cell})?.toLowerCase?.() || '');
};

export const buildRowData = (
	values: import('exceljs').CellValue[],
	headers: string[]
): Record<string, string | Record<string, string>> => {
	const translations: Record<string, string> = {};
	const otherFields: Record<string, string> = {};
	headers.forEach((header, index) => {
		if (!header) return;
		const cellValue = getExcelCellTextValue({cell: values[index + DATA_START_COL_INDEX]}) || '';
		const mapping = headers[0] === 'unit name (english)' ? HEADER_MAPPING[header] : HEADER_ARABIC_MAPPING[header];
		if (mapping?.isTranslation) {
			// if there is no arabic translation, use english translation as value
			if (mapping.key === 'ar' && cellValue === '') {
				translations['ar'] = translations['en'];
			} else {
				translations[mapping.key] = cellValue;
			}
		} else {
			otherFields[mapping.key] = cellValue;
		}
	});

	return {
		name: getExcelCellTextValue({cell: values[DATA_START_COL_INDEX]}) || '',
		translations,
		...otherFields
	};
};
