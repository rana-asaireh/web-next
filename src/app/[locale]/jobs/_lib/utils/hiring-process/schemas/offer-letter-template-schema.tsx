import {OFFERS_SETTINGS_API_LINKS} from '@settings/_lib/constants/api';
import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {ITranslateFunction} from '@/core/models/translation.interface';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {IconChevronDown} from '@tabler/icons-react';

export const getOfferLetterTemplateSchema = ({
	t
}: {
	t: ITranslateFunction;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.SELECT,
			name: 'offer_letter_template',
			label: t('offer_letter'),
			placeholder: t('select'),
			rightSection: <IconChevronDown />,
			searchable: true,
			fetchByApi: `${OFFERS_SETTINGS_API_LINKS.GET_OFFER_LETTERS}?recordStatus=active`,
			validations: [{rule: 'required'}]
		}
	];
};
