import {InputSchema} from '@bloovo/web-core/ui';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {JOB_TEMPLATES_APIS} from '@users/_lib/constants/apis';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IOrgItems} from '@users/_lib/models/job-templates.interface';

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
