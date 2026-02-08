import {InputSchema} from '@bloovo/web-core/ui';
import {FILE_INPUT_TYPE, INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IOrgItems} from '@users/_lib/models/job-templates.interface';
import {JOB_TEMPLATES_APIS} from '@settings/_lib/constants/api';
import {IconDownload} from '@tabler/icons-react';
import {FILE_API_CONFIG_PUBLIC_BUCKET} from '@core-adapter/_lib/constant/inputs';

export const getJobTemplatesDownloadSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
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
					label: org.name,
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
export const getJobTemplatesUploadSchema = (): InputSchema => {
	return {
		label: <IconDownload size={20} stroke={2} />,
		name: 'import_file',
		inputType: INPUT_TYPE.FILE_UPLOAD,
		fileInputType: FILE_INPUT_TYPE.BUTTON,
		fileApiConfig: FILE_API_CONFIG_PUBLIC_BUCKET
	};
};
