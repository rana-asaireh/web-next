import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {COMPANY_APIS} from '@company/_lib/constants/apis';

import {ICompany} from '@company/_lib/models/company.interface';

export const getGraduateSearchCardActionsSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'company',
			label: t('company'),
			placeholder: t('select'),
			searchable: true,
			validations: [{rule: 'required'}],
			SWRConfig,
			dropdownConfig: {
				api: COMPANY_APIS.LIST({})
			},
			options: ({data}: IKbOptionsCallBackParams): IKbOption[] => {
				const companies = data as ICompany[];

				return companies?.map(({_id, company_name}) => ({
					id: _id,
					value: _id,
					label: company_name
				}));
			}
		},
		{
			inputType: INPUT_TYPE.TEXT_AREA,
			name: 'note',
			resize: 'vertical',
			label: t('note'),
			placeholder: t('enter')
		}
	];
};
