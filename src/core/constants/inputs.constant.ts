import {InputType} from '@core/ui/components/models/input-base.type';
import {
	FileInputType,
	FileUploadCategory
} from '@/core/ui/components/jb-inputs/jb-file-input/models/jb-file.type';

export const INPUT_TYPE: {[key: string]: InputType} = {
	TEXT: 'text',
	TEXT_AREA: 'text-area',
	CHECKBOX: 'checkbox',
	RADIO: 'radio',
	NUMBER: 'number',
	PASSWORD: 'password',
	SWITCH: 'switch',
	RANGE_SLIDER: 'range-slider',
	SELECT: 'select',
	LOOKUP: 'lookup',
	FILE_UPLOAD: 'file-upload',
	DATE_PICKER: 'date',
	TIME_PICKER: 'time',
	PHONE: 'phone',
	URL: 'url',
	TEXT_EDITOR: 'text-editor',
	COMPOSITE: 'composite',
	SIMPLE_CALENDAR: 'simple-calendar',
	SEGMENTED_CONTROL: 'segmented-control'
};

export const FILE_INPUT_TYPE: {[key: string]: FileInputType} = {
	DROPZONE: 'DROPZONE',
	BUTTON: 'BUTTON',
	NATIVE: 'NATIVE'
};

export const FILE_UPLOAD_CATEGORY: {[key: string]: FileUploadCategory} = {
	PICTURE: 'picture',
	VIDEO: 'video',
	DOCUMENT: 'document',
	CV: 'cv',
	GENERAL: 'general'
};

export const FILE_UPLOAD_PREVIEW_ACTIONS = {
	DOWNLOAD: 'download',
	DELETE: 'delete',
	RE_UPLOAD: 're_upload',
	VIEW_FILE: 'view-file'
};

export const INPUT_PREFIX = {
	LOOKUP_INFO: 'LookupInfo',
	FILE_NAME: 'FileName'
} as const;
