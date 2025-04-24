'use client';

import React from 'react';
import {Group, Button} from '@mantine/core';
import {FileButton} from '@mantine/core';
import {IJbFileUpload} from '@/core/ui/components/jb-inputs/jb-file-input/models/jb-file.interface';
import FileReset from '@core/ui/components/jb-inputs/jb-file-input/file-reset-button';
import useFileUpload from '@core/ui/components/jb-inputs/jb-file-input/hooks/use-file-upload';

const JbFileButton: React.FC<{
	schema: IJbFileUpload;
	handleReset: () => void;
	onChange: React.Dispatch<
		React.SetStateAction<{value: string | string[] | null}>
	>;
	onFileUploadStart?: ({key}: {key: string}) => void;
	onFileUploadEnd?: ({key}: {key: string}) => void;
}> = ({schema, handleReset, onChange, onFileUploadStart, onFileUploadEnd}) => {
	const {
		showResetButton,
		resetButtonSchema,
		label,
		accept,
		multiple,
		disabled,
		name,
		...rest
	} = schema;
	const {uploadFile} = useFileUpload();
	const handleOnChange = (value: File | File[] | null) => {
		if (value) {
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
		}
	};

	return (
		<Group>
			<FileButton
				accept={accept as string}
				multiple={multiple}
				disabled={disabled}
				onChange={handleOnChange}
				{...rest}
			>
				{(props) => (
					<Button w="100%" disabled={disabled} {...props}>
						{label}
					</Button>
				)}
			</FileButton>
			{showResetButton && (
				<FileReset
					schema={resetButtonSchema}
					handleReset={handleReset}
				/>
			)}
		</Group>
	);
};

export default JbFileButton;
