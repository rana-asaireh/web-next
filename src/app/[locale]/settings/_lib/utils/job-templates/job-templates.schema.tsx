import {IKbButton, InputSchema} from '@bloovo/web-core/ui';
import {FILE_UPLOAD_CATEGORY, INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IOrgItems} from '@users/_lib/models/job-templates.interface';
import {JOB_TEMPLATES_APIS} from '@settings/_lib/constants/api';
import {IconArrowBarDown, IconArrowBarToUp} from '@tabler/icons-react';
import {FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';
import {getFieldTranslation} from '@bloovo/web-core/utils';

export const getJobTemplatesDownloadSchema = ({t, locale}: {t: ITranslateFunction; locale: string}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			SWRConfig,
			name: 'orgStructureId',
			label: t('org_structure'),
			validations: [{rule: 'required'}],
			placeholder: t('select'),
			searchable: false,
			clearable: true,
			options: ({data}) => {
				const organisations = data as IOrgItems[];

				return organisations.map((org) => ({
					label: getFieldTranslation({
						locale,
						field: org
					}),
					value: org._id,
					id: org._id
				}));
			},
			dropdownConfig: {
				api: JOB_TEMPLATES_APIS.GET_ORGANIZATIONS_LIST
			}
		}
	];
};

export const getJobTemplatesDownload = ({
	t,
	showButtonLabels
}: {
	t: ITranslateFunction;
	showButtonLabels?: boolean;
}): IKbButton => {
	return {
		fullWidth: showButtonLabels,
		size: 'lg',
		children: showButtonLabels ? (
			t('download_job_templates')
		) : (
			<IconArrowBarToUp
				size={20}
				stroke={2}
				style={{
					transform: 'rotate(180deg)'
				}}
			/>
		),
		leftSection: showButtonLabels && (
			<IconArrowBarToUp
				size={20}
				stroke={2}
				style={{
					transform: 'rotate(180deg)'
				}}
			/>
		),
		variant: 'light'
	};
};
export const getJobTemplatesImport = ({
	t,
	showButtonLabels
}: {
	t: ITranslateFunction;
	showButtonLabels?: boolean;
}): IKbButton => {
	return {
		fullWidth: showButtonLabels,
		size: 'lg',
		children: showButtonLabels ? (
			t('download_job_templates')
		) : (
			<IconArrowBarDown
				size={20}
				stroke={2}
				style={{
					transform: 'rotate(180deg)'
				}}
			/>
		),
		leftSection: showButtonLabels && (
			<IconArrowBarDown
				size={20}
				stroke={2}
				style={{
					transform: 'rotate(180deg)'
				}}
			/>
		),
		variant: 'light'
	};
};

export const getJobTemplatesUploadSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			name: 'import_file',
			inputType: INPUT_TYPE.FILE_UPLOAD,
			label: t('job_template'),
			placeholder: t('upload_job_template'),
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
			multiple: false
		}
	];
};
