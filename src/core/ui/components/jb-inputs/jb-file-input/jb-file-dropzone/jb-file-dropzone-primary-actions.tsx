import React, {ReactNode, RefObject, useState} from 'react';
import {Group} from '@mantine/core';
import {FILE_UPLOAD_PREVIEW_ACTIONS} from '@core/constants/inputs.constant';
import JbButton from '@core/ui/components/jb-button/jb-button';
import {
	downloadFile,
	getStreamableFileUrl,
	previewFile
} from '@core/utils/files';
import {clearInputError} from '@core/error/error';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import {IconDownload, IconEye, IconTrash} from '@tabler/icons-react';
import {useTranslations} from 'next-intl';
import useFileUpload from '../hooks/use-file-upload';
import {getTargetedPropertyValue} from '@core/utils/other/object';
import {useFormContext} from 'react-hook-form';
import {IJbDropzoneProps} from '../models/jb-file.interface';

const JbFileDropzonePrimaryActions = ({
	loading,
	fileUploadPreviewActions,
	openRef,
	value,
	onChange,
	setExtensionValidationError,
	name,
	disabled,
	dropzoneProps,
	onFileDeleted
}: {
	loading: boolean;
	fileUploadPreviewActions: (typeof FILE_UPLOAD_PREVIEW_ACTIONS)[keyof typeof FILE_UPLOAD_PREVIEW_ACTIONS][];
	openRef: RefObject<HTMLDivElement | null>;
	value: string | string[] | undefined;
	onChange: React.Dispatch<
		React.SetStateAction<{value: string | string[] | null}>
	>;
	setExtensionValidationError: (
		value: ((prevState: string | null) => string | null) | string | null
	) => void;
	name: string;
	disabled?: boolean;
	dropzoneProps?: IJbDropzoneProps;
	onFileDeleted?: ({fileId}: {fileId: string}) => void;
}): ReactNode => {
	const [isLoadingPreview, setIsLoadingPreview] = useState(false);
	const [isLoadingDownload, setIsLoadingDownload] = useState(false);
	const t = useTranslations('core');
	const {deleteFileFromServer, loadingDelete} = useFileUpload();
	const deleteSchema: IJbButton = {
		label: t('delete'),
		variant: 'default',
		fullWidth: false,
		size: 'sm',
		disabled,
		loading: loadingDelete,
		leftSection: <IconTrash size={18} stroke={1} />
	};
	const reUploadSchema: IJbButton = {
		label: t('re_upload'),
		fullWidth: false,
		size: 'sm',
		disabled,
		loading: loading
	};
	const downloadSchema: IJbButton = {
		label: t('download'),
		fullWidth: false,
		size: 'sm',
		loading: isLoadingDownload,
		leftSection: <IconDownload size="18" />
	};
	const previewSchema: IJbButton = {
		label: t('view_file'),
		variant: 'default',
		fullWidth: false,
		size: 'sm',
		loading: isLoadingPreview,
		leftSection: <IconEye size={18} stroke={1} />
	};
	const handleReset = async () => {
		// Handle file delete button: remove the file from the server
		if (dropzoneProps && dropzoneProps?.deleteOnSubmit) {
			onFileDeleted?.({fileId: value as string});
		} else {
			await deleteFileFromServer({
				ids: [value as string]
			});
		}
		if (onChange) {
			onChange({value: null});
		}
		setExtensionValidationError(null);
		clearInputError({inputErrorId: name});
	};

	const handleDropzoneReUploadButton = () => {
		openRef.current?.click();
	};
	const {getValues} = useFormContext();

	const fileName = getTargetedPropertyValue({
		object: getValues(),
		path: `${name}FileName`
	}) as string;

	const handleDropzonePreviewButton = async ({file}: {file: string}) => {
		setIsLoadingPreview(true);
		const fileUrl = getStreamableFileUrl({id: file});
		await previewFile({fileUrl});
		setIsLoadingPreview(false);
	};

	const handleDownloadButton = async ({
		file,
		fileName
	}: {
		file: string;
		fileName: string;
	}) => {
		setIsLoadingDownload(true);
		const fileUrl = getStreamableFileUrl({id: file});
		await downloadFile({fileUrl, fileName});
		setIsLoadingDownload(false);
	};

	return (
		<Group grow wrap="wrap" preventGrowOverflow={false} gap="sm">
			{fileUploadPreviewActions.includes(
				FILE_UPLOAD_PREVIEW_ACTIONS.DELETE
			) && (
				<JbButton
					schema={deleteSchema}
					onClick={() => handleReset()}
				></JbButton>
			)}
			{fileUploadPreviewActions.includes(
				FILE_UPLOAD_PREVIEW_ACTIONS.RE_UPLOAD
			) && (
				<JbButton
					schema={reUploadSchema}
					onClick={() => handleDropzoneReUploadButton()}
				></JbButton>
			)}

			{fileUploadPreviewActions.includes(
				FILE_UPLOAD_PREVIEW_ACTIONS.VIEW_FILE
			) && (
				<JbButton
					schema={previewSchema}
					onClick={() =>
						handleDropzonePreviewButton({
							file: value as string
						})
					}
				></JbButton>
			)}

			{fileUploadPreviewActions.includes(
				FILE_UPLOAD_PREVIEW_ACTIONS.DOWNLOAD
			) && (
				<JbButton
					schema={downloadSchema}
					onClick={() =>
						handleDownloadButton({file: value as string, fileName})
					}
				></JbButton>
			)}
		</Group>
	);
};

export default JbFileDropzonePrimaryActions;
