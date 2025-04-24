import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {IUseFormatAcceptFilesProps} from '@core/ui/components/jb-inputs/jb-file-input/models/use-format-accept-files.interface';
import {FileRejection, MIME_TYPES} from '@mantine/dropzone';
import {IJbFileUpload} from '@core/ui/components/jb-inputs/jb-file-input/models/jb-file.interface';
import {setErrorAndScrollToField} from '@/core/error/error';
import {DEFAULT_MAX_SIZE} from '@core/ui/components/jb-inputs/jb-file-input/constants/constants';

export const useFormatAcceptFiles = ({
	acceptFiles
}: IUseFormatAcceptFilesProps): {
	formattedAcceptFiles: string;
	setExtensionValidationError: (
		value: ((prevState: string | null) => string | null) | string | null
	) => void;
	extensionError: string | null;
	handleFileUploadValidationErrors: ({
		error,
		schema
	}: {
		error: FileRejection[];
		schema: IJbFileUpload;
	}) => void;
} => {
	const [extensionError, setExtensionValidationError] = useState<
		string | null
	>(null);
	const t = useTranslations('core');

	const reverseMimeTypes = Object.fromEntries(
		Object.entries(MIME_TYPES).map(([key, val]) => [val, key])
	);
	const getAllowedFilesFormats = (file: string) => reverseMimeTypes[file];
	const isMultipleFiles = Array.isArray(acceptFiles);
	const isSingleFile = typeof acceptFiles === 'string';

	const getFormattedAcceptFiles = () => {
		if (isMultipleFiles) {
			return (acceptFiles as string[])
				.map((acceptFile) => getAllowedFilesFormats(acceptFile))
				.join(', ');
		}

		if (isSingleFile) {
			return getAllowedFilesFormats(acceptFiles as string);
		}

		return '';
	};

	const formattedAcceptFiles = getFormattedAcceptFiles();

	const handleInvalidExtension = ({
		error,
		schema
	}: {
		error: FileRejection[];
		schema: IJbFileUpload;
	}) => {
		if (error[0].errors.some((err) => err.code === 'file-too-large')) {
			setErrorAndScrollToField(
				schema.name,
				t('the_file_is_larger_than_filesize', {
					filesize: schema.dropzoneProps?.maxSize ?? DEFAULT_MAX_SIZE
				}),
				true
			);

			return setExtensionValidationError(
				t('the_file_is_larger_than_filesize', {
					filesize: schema.dropzoneProps?.maxSize ?? DEFAULT_MAX_SIZE
				})
			);
		}
		setErrorAndScrollToField(
			schema.name,
			t('the_file_extension_isnt_allowed', {
				acceptedFile: formattedAcceptFiles
			}),
			true
		);
		setExtensionValidationError(
			t('the_file_extension_isnt_allowed', {
				acceptedFile: formattedAcceptFiles
			})
		);
	};

	return {
		formattedAcceptFiles,
		extensionError,
		setExtensionValidationError,
		handleFileUploadValidationErrors: handleInvalidExtension
	};
};
