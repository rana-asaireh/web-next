import {InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE, FILE_INPUT_TYPE, FILE_UPLOAD_CATEGORY} from '@bloovo/web-core/constants';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {IMAGE_MIME_TYPES} from '@files/_lib/constants/constants';

export const getChangeProfilePictureSchema = (): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			name: 'profile_picture',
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
