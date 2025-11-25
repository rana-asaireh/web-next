import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {
	IBulkAdminUserPayload,
	IImportAdminUserError
} from '@/app/[locale]/(users)/_lib/models/import-admin-users.interface';
import {IErrorMessage} from '@bloovo/web-core/models';
import {getStreamableFileUrl, kbFetch} from '@bloovo/web-core/utils';

export const getValueFromCell = ({
	cell
}: {
	cell: unknown;
}): string | undefined => {
	if (!cell) return;

	return typeof cell === 'object' &&
		cell &&
		'text' in (cell as Record<string, string | number | boolean>)
		? ((cell as Record<string, string | number | boolean>)?.text as string)
		: (cell as string);
};

const splitAndDeduplicateInput = ({
	input
}: {
	input: unknown;
}): string[] | undefined => {
	const rawInput =
		typeof input === 'object' &&
		input &&
		'text' in (input as Record<string, unknown>)
			? ((input as Record<string, unknown>)?.text as string)
			: (input as string | undefined);
	if (!rawInput) return;

	return rawInput
		.toString()
		.split(',')
		.map((item: string) => item.trim())
		.filter(Boolean);
};

const toArrayBuffer = async ({
	input
}: {
	input: File | string;
}): Promise<ArrayBuffer> => {
	if (typeof input === 'string') {
		const url = getStreamableFileUrl({
			id: input,
			fileApiConfig: FILE_API_CONFIG
		});
		const blob = await kbFetch<Blob>('', {}, url);

		return blob.arrayBuffer();
	}

	return input.arrayBuffer();
};

export const getDataFromExcelFileForUsersImport = async ({
	file
}: {
	file: File | string;
}): Promise<IBulkAdminUserPayload[]> => {
	// dynamic import to avoid SSR issues
	const ExcelJS = await import('exceljs');
	const workbook = new ExcelJS.Workbook();
	const buffer = await toArrayBuffer({input: file});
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
			first_name: getValueFromCell({cell: first_name}),
			last_name: getValueFromCell({cell: last_name}),
			email: getValueFromCell({cell: email}),
			mobile_number: getValueFromCell({cell: mobile_number}),
			job_title: getValueFromCell({cell: job_title}),
			roles: splitAndDeduplicateInput({input: roles}),
			admin_org_structures: splitAndDeduplicateInput({
				input: admin_org_structures
			}),
			employee_number: getValueFromCell({cell: employee_number}),
			delegate_to: getValueFromCell({cell: delegate_to}),
			delegate_roles: splitAndDeduplicateInput({
				input: delegate_roles
			}),
			not_specified:
				typeof not_specified === 'boolean'
					? not_specified
					: String(
						getValueFromCell({cell: not_specified})
					)?.toUpperCase() === 'TRUE',
			delegate_period_from: getValueFromCell({
				cell: delegate_period_from
			}),
			delegate_period_to: getValueFromCell({cell: delegate_period_to})
		};

		const cleanedUserPayload = Object.entries(
			user
		).reduce<IBulkAdminUserPayload>((acc, [key, value]) => {
			if (
				value !== undefined &&
				value !== null &&
				!(Array.isArray(value) && value.length === 0) &&
				value !== ''
			) {
				acc[key as keyof IBulkAdminUserPayload] = value;
			}

			return acc;
		}, {}) as IBulkAdminUserPayload;

		users.push(cleanedUserPayload);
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
