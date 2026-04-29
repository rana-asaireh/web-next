import ExcelJS from 'exceljs';
import {getArrayBufferFromInput} from '@core-adapter/_lib/utils/excel';
import {
	IBulkJobTemplateObject,
	IExcelOrgStructureAdminsUnit,
	IJobTemplatesError
} from '@jobs/_lib/models/job-templates/job-templates-interface';
import {convertStringsWithCommasIntoArray} from '@bloovo/web-core/utils';
import {ITranslateFunction} from '@bloovo/web-core/models';

/**
 * Parses an Excel file and extracts job template data
 */
export const parseJobTemplateExcelFile = async ({
	file,
	t
}: {
	file: File;
	t: ITranslateFunction;
}): Promise<IBulkJobTemplateObject[]> => {
	const ExcelJS = await import('exceljs');
	const buffer = await getArrayBufferFromInput({input: file});
	const workbook = new ExcelJS.Workbook();
	await workbook.xlsx.load(buffer);
	const sheet = workbook.getWorksheet('Bulk Upload');

	if (!sheet) {
		throw new Error(t('invalid_file'));
	}

	const rows = [] as IBulkJobTemplateObject[];
	let header: ExcelJS.Row | undefined;

	sheet.eachRow((row, index) => {
		if (index > 1) {
			rows.push(parseJobTemplateExcelDataRow(row, header));
		} else {
			header = row;
		}
	});

	return rows || [];
};

/**
 * Parses a single row from the Excel file
 */
const parseJobTemplateExcelDataRow = (row: ExcelJS.Row, header?: ExcelJS.Row): IBulkJobTemplateObject => {
	const values: string[] = [];
	row.eachCell({includeEmpty: true}, (cell) => {
		const val = cell.value;
		// Convert 'TRUE'/'FALSE' to boolean, then everything to string
		const transformed = val === 'TRUE' || val === 'FALSE' ? val === 'TRUE' : val;
		values.push(transformed?.toString() ?? '');
	});

	const headers: string[] = (header?.values as string[]) || [];

	// Find org structure column indices, it will not affect if returns -1
	const orgStructureColIndex = headers?.findIndex((col) =>
		['Org Structure  / optional', 'الهياكل التنظيمية / اختياري']?.includes(col)
	);
	// Find salary scale unit column indices, it will not affect if returns -1
	const salaryScaleColIndex = headers?.findIndex((col) =>
		[
			'Salary Scale Units (comma separated) / optional',
			'تفاصيل وحدات جداول الرواتب (تجزئة بالفاصلة)/ اختياري'
		]?.includes(col)
	);

	const orgStructColsCount = salaryScaleColIndex - orgStructureColIndex - 1;

	// Remove units headers
	headers.splice(orgStructureColIndex, orgStructColsCount > 0 ? orgStructColsCount : 0);

	// Get units values
	const orgStructureUnitsData = values.splice(orgStructureColIndex, orgStructColsCount > 0 ? orgStructColsCount : 0);

	const {
		orgStructureUnits,
		approversOrgStructureUnits,
		hiringManagersOrgStructureUnits,
		businessPartnersOrgStructureUnits
	} = parseOrgStructureUnitsFromExcelColumns(orgStructureUnitsData);

	const [
		title,
		functionalArea,
		sector,
		minimumEducation,
		languages,
		skills,
		yearsOfExperienceFrom,
		yearsOfExperienceTo,
		orgStructure,
		salaryScaleUnits,
		jobCode,
		jobTitle,
		jobRequirements,
		jobDescription
	] = values;

	return {
		title,
		sector: sector ?? undefined,
		languages: convertStringsWithCommasIntoArray({value: languages}),
		skills: convertStringsWithCommasIntoArray({value: skills}),
		salary_scale_units: convertStringsWithCommasIntoArray({value: salaryScaleUnits}),
		functional_area: functionalArea ?? '',
		minimum_education: minimumEducation ?? '',
		years_of_experience_from: yearsOfExperienceFrom ?? undefined,
		years_of_experience_to: yearsOfExperienceTo ?? undefined,
		org_structure: orgStructure ?? undefined,
		org_structure_units: orgStructureUnits.length ? orgStructureUnits : undefined,
		approvers: approversOrgStructureUnits.length ? approversOrgStructureUnits : [],
		hiring_managers: hiringManagersOrgStructureUnits.length ? hiringManagersOrgStructureUnits : [],
		job_requirements: jobRequirements ?? undefined,
		job_description: jobDescription ?? undefined,
		job_code: jobCode ?? undefined,
		job_title: jobTitle ?? undefined,
		translations: generateTranslationsFromImports({headers, values}),
		business_partners: businessPartnersOrgStructureUnits.length ? businessPartnersOrgStructureUnits : undefined
	};
};

/**
 * Gets unit admin structure from unit and admins string
 */
const buildOrgStructureAdminsUni = (unit: string, admins: string): IExcelOrgStructureAdminsUnit => {
	return {
		unit_id: unit,
		admins: admins
			?.split(',')
			?.map((item) => item.trim())
			.filter((item) => item)
	};
};

/**
 * Fills org structure units data from Excel columns


 * Data structure:
 * - index i: OrgStructureUnit
 * - index i+1: Approvers for i OrgStructureUnit
 * - index i+2: HiringManagers for i OrgStructureUnit
 * - index i+3: BusinessPartners for i OrgStructureUnit (optional)
 */
const parseOrgStructureUnitsFromExcelColumns = (
	data: string[]
): {
	orgStructureUnits: string[];
	approversOrgStructureUnits: IExcelOrgStructureAdminsUnit[];
	hiringManagersOrgStructureUnits: IExcelOrgStructureAdminsUnit[];
	businessPartnersOrgStructureUnits: IExcelOrgStructureAdminsUnit[];
} => {
	const orgStructureUnits: string[] = [];
	const approversOrgStructureUnits: IExcelOrgStructureAdminsUnit[] = [];
	const hiringManagersOrgStructureUnits: IExcelOrgStructureAdminsUnit[] = [];
	const businessPartnersOrgStructureUnits: IExcelOrgStructureAdminsUnit[] = [];

	let currentIndex = 0;
	while (currentIndex < data.length) {
		const unit = data[currentIndex];
		const approver = data[currentIndex + 1];
		const hiringManager = data[currentIndex + 2];
		const businessPartner = data[currentIndex + 3];

		if (unit) {
			orgStructureUnits.push(unit);

			if (approver) {
				approversOrgStructureUnits.push(buildOrgStructureAdminsUni(unit, approver));
			}
			if (hiringManager) {
				hiringManagersOrgStructureUnits.push(buildOrgStructureAdminsUni(unit, hiringManager));
			}
			if (businessPartner) {
				businessPartnersOrgStructureUnits.push(buildOrgStructureAdminsUni(unit, businessPartner));
			}
		}

		currentIndex += 3; // Move by 3 for standard chunk
		if (businessPartner !== undefined) {
			currentIndex += 1; // Move by an extra 1 if there is a business partner column
		}
	}

	return {
		orgStructureUnits,
		approversOrgStructureUnits,
		hiringManagersOrgStructureUnits,
		businessPartnersOrgStructureUnits
	};
};

/**
 * Generates translations from header and values
 */
const generateTranslationsFromImports = ({
	headers,
	values,
	isJobPost = false
}: {
	headers: string[];
	values: string[];
	isJobPost?: boolean;
}): Record<string, {job_description?: string; job_requirements?: string; job_title?: string}> | undefined => {
	const translations: Record<string, {job_description?: string; job_requirements?: string; job_title?: string}> = {};
	const map = new Map<string[], string>();

	const translationKeywords = [
		['job requirements', 'تفصايل متطلبات الوظيفة', 'متطلبات العمل'],
		['job description', 'الوصف الوظيفي'],
		['job title', 'عنوان الوظيفة', 'المسمى الوظيفي']
	];

	map.set(translationKeywords[0], 'job_requirements');
	map.set(translationKeywords[1], 'job_description');
	map.set(translationKeywords[2], isJobPost ? 'title' : 'job_title');

	translationKeywords.forEach((translationKeywordItem) => {
		headers
			.filter(
				(header) => header && translationKeywordItem.some((keyword) => header.toLowerCase().includes(keyword))
			)
			.forEach((header) => {
				const headerValueIndex = headers.findIndex((item) => item === header) - 1;
				// Follow custom template format to extract language from header
				// Format: "... - LANG" (e.g., "Job Title - EN", "Job Description - AR")
				// So we get the substring after the last '-' and trim it to get the language code
				const langIndex = header.lastIndexOf('-') + 2;
				const lang = header.slice(langIndex).trim();

				if (lang && headerValueIndex >= 0 && values[headerValueIndex]) {
					translations[lang] = {
						...translations[lang],
						[map.get(translationKeywordItem) as string]: values[headerValueIndex]
					};
				}
			});
	});

	return Object.keys(translations).length > 0 ? translations : undefined;
};

/**
 * Parses validation errors from API response and formats them for display
 */
export const getImportTemplateErrorMessages = ({errors}: IJobTemplatesError): string[] => {
	const errorsMap = new Map<number, string[]>();
	errors?.forEach((error) => {
		let message: string;
		let rowNumber: number;
		if (typeof error === 'string') {
			message = error;
			const numberMatch = message.match(/^\d+|\d+\b|\d+(?=\w)/g);
			rowNumber = numberMatch ? +numberMatch[0] : 0;
		} else {
			message = error.error.message || '';
			rowNumber = error.error.row || 0;
		}

		// Remove row number from message
		const regularExpression = new RegExp(`at row: ${rowNumber}`);
		message = message.replace(regularExpression, '').trim();

		if (message) {
			const existing = errorsMap.get(rowNumber) || [];
			existing.push(message);
			errorsMap.set(rowNumber, existing);
		}
	});
	let errorMessages = [] as string[];
	if (errorsMap) {
		for (const errs of errorsMap.values()) {
			errorMessages.push(...errs);
		}
	}

	return errorMessages;
};
