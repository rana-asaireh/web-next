'use client';

import React, {useRef} from 'react';
import {Dropzone} from '@mantine/dropzone';
import {Flex, Text, ThemeIcon} from '@mantine/core';
import {
	Accept,
	IJbFileUpload
} from '@/core/ui/components/jb-inputs/jb-file-input/models/jb-file.interface';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {IconFileText, IconPhoto} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import classes from '../styles/jb-file.module.css';
import {useFormatAcceptFiles} from '@core/ui/components/jb-inputs/jb-file-input/hooks/use-format-accept-files';
import JbFileDropzonePreview from './jb-file-dropzone-preview';
import useFileUpload from '@core/ui/components/jb-inputs/jb-file-input/hooks/use-file-upload';
import {FILE_UPLOAD_CATEGORY} from '@/core/constants/inputs.constant';
import {clearInputError} from '@/core/error/error';
import {FILE_UPLOAD_PREVIEW_ACTIONS} from '@core/constants/inputs.constant';
import JbFileDropzonePrimaryActions from '@core/ui/components/jb-inputs/jb-file-input/jb-file-dropzone/jb-file-dropzone-primary-actions';
import {DEFAULT_MAX_SIZE} from '@core/ui/components/jb-inputs/jb-file-input/constants/constants';
import {isRequiredField} from '@/core/utils/validations/schema-validations/form-schema.validation';
import labelClasses from '@core/ui/theme/mantine.module.css';

const JbFileDropZone: React.FC<{
	schema: IJbFileUpload;
	value: string | string[] | null;
	onChange: React.Dispatch<
		React.SetStateAction<{value: string | string[] | null}>
	>;
	onFileUploadStart?: ({key}: {key: string}) => void;
	onFileUploadEnd?: ({key}: {key: string}) => void;
	onFileDeleted?: ({fileId}: {fileId: string}) => void;
}> = ({
	schema,
	value,
	onChange,
	onFileUploadStart,
	onFileUploadEnd,
	onFileDeleted
}) => {
	const {
		multiple,
		accept,
		radius,
		disabled,
		dropzoneProps,
		fileUploadCategory,
		name,
		fileUploadPreviewActions = [
			FILE_UPLOAD_PREVIEW_ACTIONS.RE_UPLOAD,
			FILE_UPLOAD_PREVIEW_ACTIONS.VIEW_FILE,
			FILE_UPLOAD_PREVIEW_ACTIONS.DELETE
		]
	} = schema;
	const maxSize = dropzoneProps?.maxSize ?? DEFAULT_MAX_SIZE;
	const openRef = useRef<HTMLDivElement>(null);
	const {uploadFile, loading} = useFileUpload();
	const handleOnChange = async (value: File[]) => {
		clearInputError({inputErrorId: schema.name});
		setExtensionValidationError(null);
		if (onFileUploadStart) {
			onFileUploadStart({key: name});
		}
		uploadFile({
			files: value,
			category: schema.fileUploadCategory,
			multiple: !!schema.multiple,
			inputName: name
		})
			.then((response) => {
				if (response) {
					const {_id} = response;
					onChange({value: _id});
				}
			})
			.finally(() => {
				if (onFileUploadEnd) {
					onFileUploadEnd({key: name});
				}
			});
	};
	const t = useTranslations('core');

	const {
		formattedAcceptFiles,
		extensionError,
		setExtensionValidationError,
		handleFileUploadValidationErrors
	} = useFormatAcceptFiles({
		acceptFiles: schema.accept
	});
	const isRequired = isRequiredField({validations: schema.validations});

	return (
		<>
			{schema.uploadFileLabel && (
				<Text className={labelClasses.label}>
					{schema.uploadFileLabel}
					{isRequired && (
						<Text c="var(--mantine-color-error)" span ms="xs">
							*
						</Text>
					)}
				</Text>
			)}
			<Dropzone
				ref={openRef}
				style={{
					display: value?.length ? 'none' : '',
					height: value?.length ? '0' : '100%',
					paddingTop: value?.length ? '0' : '',
					paddingBottom: value?.length ? '0' : '',
					borderColor: extensionError ? '#ff6b6b' : ''
				}}
				onDrop={handleOnChange}
				maxSize={maxSize * 1024 ** 2}
				disabled={disabled}
				multiple={multiple}
				loading={loading}
				accept={accept as string[] | Accept | undefined}
				radius={radius}
				className={`${disabled ? classes.disabled : ''}`}
				onReject={(error) =>
					handleFileUploadValidationErrors({error, schema})
				}
			>
				<Flex
					h="100%"
					gap="sm"
					justify="center"
					align="center"
					direction="column"
				>
					{fileUploadCategory == FILE_UPLOAD_CATEGORY.PICTURE && (
						<ThemeIcon size="lg" variant="transparent">
							<IconPhoto />
						</ThemeIcon>
					)}
					{[
						FILE_UPLOAD_CATEGORY.DOCUMENT,
						FILE_UPLOAD_CATEGORY.CV,
						FILE_UPLOAD_CATEGORY.GENERAL
					].includes(fileUploadCategory) && (
						<ThemeIcon radius="xl" size="lg" variant="light">
							<IconFileText />
						</ThemeIcon>
					)}
					<Text
						c={LAYOUT_COLORS.SUB_HEADING}
						ta="center"
						fw="bold"
						size="sm"
					>
						{schema.label}
					</Text>
					<Flex gap="xs">
						<Text
							component="span"
							ta="center"
							className="primary-color-light"
							fw="bold"
							size="sm"
						>
							{t('click_to_upload')}
						</Text>
						<Text
							c={LAYOUT_COLORS.SUB_HEADING}
							component="span"
							ta="center"
							size="sm"
						>
							{t('or_drag_and_drop')}
						</Text>
					</Flex>
					<Text c={LAYOUT_COLORS.SUB_HEADING} ta="center" size="sm">
						{t('only_files_with_max_of_size_mb', {
							acceptedFile: formattedAcceptFiles.toUpperCase(),
							maxSize: maxSize
						})}
					</Text>
				</Flex>
			</Dropzone>
			{!!value?.length && (
				<Flex
					h="100%"
					p="md"
					className={classes.dropZone}
					gap="xs"
					justify="center"
					align="center"
					direction="column"
					miw="17.5rem"
					style={{borderColor: extensionError ? '#ff6b6b' : ''}}
				>
					<JbFileDropzonePreview
						files={value}
					></JbFileDropzonePreview>
					<Text c={LAYOUT_COLORS.SUB_HEADING} fw="bold" size="sm">
						{schema.label}
					</Text>
					<JbFileDropzonePrimaryActions
						fileUploadPreviewActions={fileUploadPreviewActions}
						loading={loading}
						openRef={openRef}
						disabled={disabled}
						onChange={onChange}
						value={value}
						setExtensionValidationError={
							setExtensionValidationError
						}
						dropzoneProps={dropzoneProps}
						name={schema.name}
						onFileDeleted={onFileDeleted}
					/>
				</Flex>
			)}
		</>
	);
};

export default JbFileDropZone;
