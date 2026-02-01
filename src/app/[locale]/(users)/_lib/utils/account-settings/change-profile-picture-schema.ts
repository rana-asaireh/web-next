import {InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE, FILE_INPUT_TYPE, FILE_UPLOAD_CATEGORY} from '@bloovo/web-core/constants';
import {IMAGE_MIME_TYPES} from '@core-adapter/_lib/constant/general';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';

export const getChangeProfilePictureSchema = (): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			name: 'uploadedFile',
			label: '',
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.PICTURE,
			accept: IMAGE_MIME_TYPES,
			fileApiConfig: FILE_API_CONFIG,
			multiple: false,
			dropzoneProps: {
				maxSize: 3,
				deleteOnSubmit: true
			}
		}
	];
};
