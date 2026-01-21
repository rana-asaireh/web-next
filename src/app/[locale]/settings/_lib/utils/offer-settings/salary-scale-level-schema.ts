import {FILE_UPLOAD_CATEGORY, FILE_UPLOAD_PREVIEW_ACTIONS, INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {ISalaryScaleItem} from '@settings/_lib/models/offer-settings/salary-scale.interface';
import {ITranslateFunction, LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';

export const getLevelsFormSchema = ({
	t,
	scale,
	disabled,
	locale
}: {
	t: ITranslateFunction;
	scale: ISalaryScaleItem;
	locale: LANGUAGES_ABBREVIATION;
	disabled: boolean;
}): InputSchema => {
	return {
		inputType: INPUT_TYPE.DROPDOWN,
		name: scale.name,
		label: scale.name,
		placeholder: t('select'),
		SWRConfig,
		columnsSpan: 12,
		searchable: true,
		isDebounced: false,
		options: (): IKbOption[] => {
			return scale.units?.map(({_id}, index) => ({
				label: getFieldTranslation({
					field: scale.units[index],
					locale
				}),
				value: _id,
				id: _id
			}));
		},
		disabled
	};
};
export const getSalaryScaleStructureSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			name: 'salaryScaleStructure',
			inputType: INPUT_TYPE.FILE_UPLOAD,
			label: t('salary_scale_structure'),
			placeholder: t('upload_salary_scale_structure'),
			fileInputType: 'DROPZONE',
			fileUploadCategory: FILE_UPLOAD_CATEGORY.DOCUMENT,
			accept: ['.xlsx'],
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
