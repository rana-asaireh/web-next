import {
	INPUT_TYPE,
	FILE_INPUT_TYPE,
	FILE_UPLOAD_CATEGORY
} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {MIME_TYPES} from '@mantine/dropzone';

export const getOfferUploadSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.FILE_UPLOAD,
			label: t('offer_letter'),
			name: 'offerFile',
			fileInputType: FILE_INPUT_TYPE.DROPZONE,
			fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
			dropzoneProps: {
				maxSize: 5
			},
			accept: [MIME_TYPES.pdf],
			multiple: false
		}
	];
};
