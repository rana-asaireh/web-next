import React from 'react';
import {Group, FileInput} from '@mantine/core';
import {IJbFileUpload} from '@/core/ui/components/jb-inputs/jb-file-input/models/jb-file.interface';
import FileReset from '@core/ui/components/jb-inputs/jb-file-input/file-reset-button';
import {isRequiredField} from '@core/utils/validations/schema-validations/form-schema.validation';
import useFileUpload from '@core/ui/components/jb-inputs/jb-file-input/hooks/use-file-upload';

const JbFileNative: React.FC<{
	value: string | string[] | null;
	schema: IJbFileUpload;
	handleReset: () => void;
	onChange: React.Dispatch<
		React.SetStateAction<{value: string | string[] | null}>
	>;
	onFileUploadStart?: ({key}: {key: string}) => void;
	onFileUploadEnd?: ({key}: {key: string}) => void;
}> = ({schema, handleReset, onChange, onFileUploadStart, onFileUploadEnd}) => {
	const {
		name,
		showResetButton,
		multiple,
		nativeFileProps,
		resetButtonSchema,
		accept,
		disabled,
		size,
		placeholder,
		radius,
		leftSection,
		rightSection,
		label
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

	const isRequired = isRequiredField({validations: schema.validations});
	//TODO:: handle value for FileInput

	return (
		<Group>
			<FileInput
				label={label}
				multiple={multiple}
				accept={accept as string}
				placeholder={placeholder}
				disabled={disabled}
				size={size}
				withAsterisk={isRequired}
				radius={radius}
				leftSection={leftSection}
				rightSection={rightSection}
				onChange={handleOnChange}
				{...nativeFileProps}
			/>

			{showResetButton && (
				<FileReset
					schema={resetButtonSchema}
					handleReset={handleReset}
				/>
			)}
		</Group>
	);
};

export default JbFileNative;
