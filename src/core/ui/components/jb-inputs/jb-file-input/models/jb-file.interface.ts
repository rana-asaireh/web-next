import {IInputBase} from '@core/ui/components/models/input-base.interface';
import {FileInputType, FileUploadCategory} from './jb-file.type';
import {IJbButton} from '@core/ui/components/jb-button/models/jb-button.interface';
import {Variant} from '@core/ui/components/jb-button/models/jb-button.type';
import {FILE_UPLOAD_PREVIEW_ACTIONS} from '@core/constants/inputs.constant';

export interface IJbFileUpload extends IInputBase<File | File[]> {
	fileInputType: FileInputType;
	dropzoneProps?: IJbDropzoneProps;
	nativeFileProps?: IJbNativeFileInputProps;
	showResetButton?: boolean;
	multiple?: boolean;
	resetButtonSchema?: IJbButton;
	uploadFileLabel?: React.ReactNode;
	fileUploadCategory: FileUploadCategory;
	accept?: Accept | string | string[];
	variant: Variant;
	fileUploadPreviewActions?: (typeof FILE_UPLOAD_PREVIEW_ACTIONS)[keyof typeof FILE_UPLOAD_PREVIEW_ACTIONS][];
}

export interface IJbDropzoneProps {
	loading?: boolean;
	maxFiles?: number;
	maxSize?: number;
	fileName?: string;
	deleteOnSubmit?: boolean;
}
interface IJbNativeFileInputProps {
	clearable?: boolean;
}

// a type of dropzone accept types
export interface Accept {
	[key: string]: string[];
}
