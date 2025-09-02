import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema} from '@bloovo/web-core/ui';
import {OFFERS_SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {IconChevronDown} from '@tabler/icons-react';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';

export const getOfferLetterTemplateSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.SELECT,
			SWRConfig,
			name: 'offer_letter_template',
			label: t('offer_letter'),
			placeholder: t('select'),
			rightSection: <IconChevronDown />,
			searchable: true,
			// Updated to match the new fetchByApi implementation; will be revised again during page refactor
			fetchByApi: {
				api: `${OFFERS_SETTINGS_API_LINKS.GET_OFFER_LETTERS}?recordStatus=active`
			},
			validations: [{rule: 'required'}]
		}
	];
};
