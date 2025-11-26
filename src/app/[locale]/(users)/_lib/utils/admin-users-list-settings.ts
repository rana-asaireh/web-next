import {
	IBulkAdminUserPayload,
	IImportAdminUserError
} from '@users/_lib/models/import-admin-users.interface';
import {IErrorMessage} from '@bloovo/web-core/models';
import {
	getExcelCellTextValue,
	splitExcelCellTextValues,
	getArrayBufferFromInput,
	getCleanRawPayload
} from '@core-adapter/_lib/utils/excel';

export const getDataFromExcelFileForUsersImport = async ({
	file
}: {
	file: File | string;
}): Promise<IBulkAdminUserPayload[]> => {
	// dynamic import to avoid SSR issues
	const ExcelJS = await import('exceljs');
	const workbook = new ExcelJS.Workbook();
	const buffer = await getArrayBufferFromInput({input: file});
	await workbook.xlsx.load(buffer);
	const sheet = workbook.worksheets[0];
	const users: IBulkAdminUserPayload[] = [];

	sheet.eachRow((row: unknown, index: number) => {
		const excelRow = row as unknown as import('exceljs').Row;
		if (index === 1) return; // skip header
		const values = (excelRow.values || []) as unknown[];
		const [
			,
			first_name,
			last_name,
			email,
			employee_number,
			mobile_number,
			job_title,
			roles,
			admin_org_structures,
			delegate_to,
			delegate_roles,
			not_specified,
			delegate_period_from,
			delegate_period_to
		] = values;

		const user: IBulkAdminUserPayload = {
			first_name: getExcelCellTextValue({cell: first_name}),
			last_name: getExcelCellTextValue({cell: last_name}),
			email: getExcelCellTextValue({cell: email}),
			mobile_number: getExcelCellTextValue({cell: mobile_number}),
			job_title: getExcelCellTextValue({cell: job_title}),
			roles: splitExcelCellTextValues({input: roles}),
			admin_org_structures: splitExcelCellTextValues({
				input: admin_org_structures
			}),
			employee_number: getExcelCellTextValue({cell: employee_number}),
			delegate_to: getExcelCellTextValue({cell: delegate_to}),
			delegate_roles: splitExcelCellTextValues({
				input: delegate_roles
			}),
			not_specified:
				typeof not_specified === 'boolean'
					? not_specified
					: String(
						getExcelCellTextValue({cell: not_specified})
					)?.toUpperCase() === 'TRUE',
			delegate_period_from: getExcelCellTextValue({
				cell: delegate_period_from
			}),
			delegate_period_to: getExcelCellTextValue({
				cell: delegate_period_to
			})
		};

		const cleanedUserPayload = getCleanRawPayload(user);
		users.push(cleanedUserPayload as IBulkAdminUserPayload);
	});

	return users;
};

export const getErrorMessagesForUsersImport = (
	errors: IErrorMessage[]
): IImportAdminUserError[] => {
	const mappedErrors: IImportAdminUserError[] = errors.map((err) => {
		// Case 1: Converted Errors from global handler -> { property, error: { message, rule } }
		if (
			err &&
			typeof err === 'object' &&
			typeof (err as {error?: {message?: string}})?.error?.message ===
				'string'
		) {
			return {
				message: (err as {error: {message: string}}).error.message
			};
		}
		// Case 2: Raw API shape -> { msg?: string, message?: string, line?: number, ... }
		const maybeMsg =
			(err as {msg?: string})?.msg ||
			(err as {message?: string})?.message ||
			'';
		const maybeLine = (err as {line?: number})?.line;

		return {
			msg: maybeMsg,
			message: maybeMsg,
			line: typeof maybeLine === 'number' ? maybeLine : undefined
		};
	});

	return mappedErrors;
};
