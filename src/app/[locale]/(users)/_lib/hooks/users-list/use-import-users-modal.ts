import {FieldValues, UseFormReturn} from 'react-hook-form';
import {useTranslations} from 'next-intl';
import {useState} from 'react';
import {
	getStreamableFileUrl,
	kbFetch,
	showDangerToast,
	showSuccessToast
} from '@bloovo/web-core/utils';
import {Errors} from '@bloovo/web-core/models';
import {useZodForm} from '@core-adapter/_lib/hooks/use-zod-form';
import {InputSchema} from '@bloovo/web-core/ui';
import {USERS_ADMIN_LINKS} from '@users/_lib/constants/api';
import {
	IBulkUserPayload,
	IImportUserError
} from '@users/_lib/models/import-users.interface';
import {
	FILE_UPLOAD_CATEGORY,
	FILE_UPLOAD_PREVIEW_ACTIONS,
	INPUT_TYPE
} from '@bloovo/web-core/constants';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';

export const useImportUsersModal = (): {
	methods: UseFormReturn<FieldValues>;
	inputsSchema: InputSchema[];
	isLoading: boolean;
	errorsList: IImportUserError[];
	onSubmit: (
		fieldData: FieldValues,
		args: {onClose: () => void}
	) => Promise<void>;
	getFormattedErrorMessage: ({error}: {error: IImportUserError}) => string;
	clearErrors: () => void;
} => {
	const t = useTranslations('settings_users_list');
	const [isLoading, setIsLoading] = useState(false);
	const [errorsList, setErrorsList] = useState<IImportUserError[]>([]);

	const inputsSchema: InputSchema[] = [
		{
			name: 'usersFile',
			inputType: INPUT_TYPE.FILE_UPLOAD,
			label: '',
			fileInputType: 'DROPZONE',
			fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
			accept: ['.xlsx', '.xls'],
			variant: 'outline',
			validations: [{rule: 'required'}],
			dropzoneProps: {
				maxFiles: 1,
				maxSize: 10
			},
			fileApiConfig: {
				uploadFileUrl: '/files?public=true',
				uploadedFileIdKey: 'file_key',
				getFileUrl: '/files?fileKey={id}'
				// deleteFileUrl:'/files?fileKey={id}'
			},
			fileUploadPreviewActions: [
				FILE_UPLOAD_PREVIEW_ACTIONS.DELETE,
				FILE_UPLOAD_PREVIEW_ACTIONS.RE_UPLOAD
			]
		}
	];

	const methods = useZodForm({
		inputSchema: inputsSchema
	});

	const getValue = ({cell}: {cell: unknown}): string | undefined => {
		if (!cell) return;

		return typeof cell === 'object' &&
			cell &&
			'text' in (cell as Record<string, unknown>)
			? ((cell as Record<string, unknown>)?.text as string)
			: (cell as string);
	};

	const splitAndDeduplicateInput = ({
		input
	}: {
		input: unknown;
	}): string[] | undefined => {
		const raw =
			typeof input === 'object' &&
			input &&
			'text' in (input as Record<string, unknown>)
				? ((input as Record<string, unknown>)?.text as string)
				: (input as string | undefined);
		if (!raw) return;

		return raw
			.toString()
			.split(',')
			.map((item: string) => item.trim())
			.filter(Boolean);
	};

	// resolve ArrayBuffer from a File object or from an uploaded file key (string)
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

	const parseExcelFile = async ({
		file
	}: {
		file: File | string;
	}): Promise<IBulkUserPayload[]> => {
		// dynamic import to avoid SSR issues
		const ExcelJS = await import('exceljs');
		const workbook = new ExcelJS.Workbook();
		const buffer = await toArrayBuffer({input: file});
		await workbook.xlsx.load(buffer);
		const sheet = workbook.worksheets[0];
		const users: IBulkUserPayload[] = [];

		sheet.eachRow((row: unknown, index: number) => {
			const r = row as unknown as import('exceljs').Row;
			if (index === 1) return; // skip header
			const values = (r.values || []) as unknown[];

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

			const user: IBulkUserPayload = {
				first_name: getValue({cell: first_name}),
				last_name: getValue({cell: last_name}),
				email: getValue({cell: email}),
				mobile_number: getValue({cell: mobile_number}),
				job_title: getValue({cell: job_title}),
				roles: splitAndDeduplicateInput({input: roles}),
				admin_org_structures: splitAndDeduplicateInput({
					input: admin_org_structures
				}),
				employee_number: getValue({cell: employee_number}),
				delegate_to: getValue({cell: delegate_to}),
				delegate_roles: splitAndDeduplicateInput({
					input: delegate_roles
				}),
				not_specified:
					typeof not_specified === 'boolean'
						? not_specified
						: String(
							getValue({cell: not_specified})
						)?.toUpperCase() === 'TRUE',
				delegate_period_from: getValue({cell: delegate_period_from}),
				delegate_period_to: getValue({cell: delegate_period_to})
			};

			// remove empty keys
			const sanitized = Object.entries(user).reduce<IBulkUserPayload>(
				(acc, [key, value]) => {
					if (
						value !== undefined &&
						value !== null &&
						!(Array.isArray(value) && value.length === 0) &&
						value !== ''
					) {
						// @ts-expect-error index signature
						acc[key] = value;
					}

					return acc;
				},
				{}
			);

			users.push(sanitized);
		});

		return users;
	};

	const onSubmit = async (
		fieldData: FieldValues,
		{onClose}: {onClose: () => void}
	) => {
		try {
			setIsLoading(true);
			setErrorsList([]);
			const file = fieldData?.usersFile as
				| string
				| string[]
				| File
				| File[];
			const selected = Array.isArray(file) ? file[0] : file;
			if (!selected) {
				showDangerToast({message: 'File is required'});

				return;
			}

			const usersList = await parseExcelFile({file: selected});
			const {errors} = await kbFetch<{errors?: IImportUserError[]}>(
				USERS_ADMIN_LINKS.IMPORT_USERS,
				{
					method: 'POST',
					payload: usersList
				}
			);

			if (errors && errors.length) {
				setErrorsList(errors);

				return;
			}

			showSuccessToast({message: t('close')});
			onClose();
		} catch (error) {
			// Handle validation errors thrown by global fetch handler or returned by API
			const globalErrors =
				(error as Errors)?.errors ||
				(error as {errors?: Array<unknown>})?.errors ||
				[];

			if (Array.isArray(globalErrors) && globalErrors.length) {
				const mappedErrors: IImportUserError[] = globalErrors.map(
					(err) => {
						// Case 1: Converted Errors from global handler -> { property, error: { message, rule } }
						if (
							err &&
							typeof err === 'object' &&
							typeof (err as {error?: {message?: string}})?.error
								?.message === 'string'
						) {
							return {
								message: (err as {error: {message: string}})
									.error.message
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
							line:
								typeof maybeLine === 'number'
									? maybeLine
									: undefined
						};
					}
				);
				setErrorsList(mappedErrors);
			} else {
				const message =
					(error as {message?: string})?.message || 'Error';
				showDangerToast({message});
			}
		} finally {
			setIsLoading(false);
		}
	};

	const getFormattedErrorMessage = ({
		error
	}: {
		error: IImportUserError;
	}): string => {
		const linePrefix =
			error.line !== undefined ? `#${(error.line || 0) + 1}: ` : '';

		return `${linePrefix}${error.message || error.msg || ''}`;
	};

	return {
		methods,
		inputsSchema,
		isLoading,
		errorsList,
		onSubmit,
		getFormattedErrorMessage,
		clearErrors: () => setErrorsList([])
	};
};
