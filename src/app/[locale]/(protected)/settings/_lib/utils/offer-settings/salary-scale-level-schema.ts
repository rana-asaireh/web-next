import {FILE_UPLOAD_CATEGORY, FILE_UPLOAD_PREVIEW_ACTIONS, INPUT_TYPE} from '@bloovo/web-core/constants';
import {InputSchema} from '@bloovo/web-core/ui';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';

// TODO (future): Move Excel file extensions to a shared constant in the core package
// (e.g., EXCEL_FILE_EXTENSIONS = ['.xlsx', '.xls']) since this will likely be reused
export const getSalaryScaleStructureSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			name: 'salaryScaleStructure',
			inputType: INPUT_TYPE.FILE_UPLOAD,
			label: t('salary_scale_structure'),
			placeholder: t('upload_salary_scale_structure'),
			fileInputType: 'DROPZONE',
			fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
			accept: ['.xlsx', '.xls'],
			variant: 'outline',
			validations: [{rule: 'required'}],
			dropzoneProps: {
				maxFiles: 1,
				maxSize: 10,
				deleteOnSubmit: true
			},
			fileApiConfig: FILE_API_CONFIG_PUBLIC_BUCKET,
			fileUploadPreviewActions: [FILE_UPLOAD_PREVIEW_ACTIONS.RE_UPLOAD],
			multiple: false
		}
	];
};
