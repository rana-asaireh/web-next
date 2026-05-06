import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption, InputSchema} from '@bloovo/web-core/ui';
import {IKbOptionsCallBackParams} from '@bloovo/web-core/inputs';
import {COMPANY_APIS} from '@company/_lib/constants/apis';
import {ICompany} from '@company/_lib/models/company.interface';
import {getCandidateListFilterSchema} from '@search/_lib/components/utils/candidate-list-filter-schema';
import {IWebsiteSettings} from '@settings/_lib/models/website-settings.interface';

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

export const getGraduateSearchListPrimaryFilterSchema = ({
	t,
	isAdmin = false,
	settings
}: {
	t: ITranslateFunction;
	settings: IWebsiteSettings;
	isAdmin?: boolean;
}): InputSchema[] => {
	const standardFilters = getCandidateListFilterSchema({t, settings});

	if (!isAdmin) {
		return standardFilters;
	}

	return [
		{
			inputType: INPUT_TYPE.RADIO,
			name: 'company_association',
			options: [
				{id: 'true', label: t('linked_to_company'), value: 'true'},
				{id: 'false', label: t('not_linked_to_any_company'), value: 'false'}
			],
			isFilterInput: true,
			filterConfig: {
				accordianLabel: 'company_association'
			}
		},
		{
			inputType: INPUT_TYPE.DROPDOWN,
			name: 'linked_company',
			placeholder: t('select'),
			searchable: true,
			SWRConfig,
			isFilterInput: true,
			multiselect: true,
			options: () => [],
			filterConfig: {accordianLabel: 'linked_company_name'}
		},
		...standardFilters
	];
};

export const getGraduateBulkSelectionSchema = ({
	t
}: {
	t: ITranslateFunction;
}): {selectFirstPage: InputSchema; selectAllPages: InputSchema} => {
	return {
		selectFirstPage: {
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'selectFirstPage',
			options: [
				{
					id: 'selectFirstPage',
					label: t('select_current_page'),
					value: 'selectFirstPage'
				}
			]
		},
		selectAllPages: {
			inputType: INPUT_TYPE.CHECKBOX,
			name: 'selectAllPages',
			options: [
				{
					id: 'selectAllPages',
					label: t('select_all_pages'),
					value: 'selectAllPages'
				}
			]
		}
	};
};
