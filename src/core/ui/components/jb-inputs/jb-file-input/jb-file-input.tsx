import React from 'react';
import {Stack, Text} from '@mantine/core';
import {IJbFileUpload} from '@/core/ui/components/jb-inputs/jb-file-input/models/jb-file.interface';
import JbFileButton from '@/core/ui/components/jb-inputs/jb-file-input/jb-file-button/jb-file-button';
import JbFileDropZone from '@/core/ui/components/jb-inputs/jb-file-input/jb-file-dropzone/jb-file-dropzone';
import JbFileNative from '@/core/ui/components/jb-inputs/jb-file-input/jb-file-native/jb-file-native';
import '@mantine/dropzone/styles.css';

const JbFileUpload: React.FC<{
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
	const {fileInputType = 'DROPZONE', error} = schema;
	const handleReset = () => {
		onChange({value: null});
	};
	const renderInput = {
		DROPZONE: () => (
			<JbFileDropZone
				schema={schema}
				value={value}
				onChange={onChange}
				onFileUploadStart={onFileUploadStart}
				onFileUploadEnd={onFileUploadEnd}
				onFileDeleted={onFileDeleted}
			/>
		),
		BUTTON: () => (
			<JbFileButton
				schema={schema}
				handleReset={handleReset}
				onChange={onChange}
				onFileUploadStart={onFileUploadStart}
				onFileUploadEnd={onFileUploadEnd}
			/>
		),
		NATIVE: () => (
			<JbFileNative
				value={value}
				schema={schema}
				handleReset={handleReset}
				onChange={onChange}
				onFileUploadStart={onFileUploadStart}
				onFileUploadEnd={onFileUploadEnd}
			/>
		)
	};
	const renderError = () =>
		error && (
			<Text size="sm" c="danger">
				{error}
			</Text>
		);

	return (
		<Stack gap="xs" h="100%">
			{renderInput[fileInputType] ? renderInput[fileInputType]() : null}
			{renderError()}
		</Stack>
	);
};

export default JbFileUpload;
