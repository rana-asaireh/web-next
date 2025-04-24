import CandidateSearchTooltip from '@search/_lib/components/candidate-search/candidate-search-tooltip';
import {INPUT_TYPE} from '@/core/constants/inputs.constant';
import {InputSchema} from '@/core/ui/components/models/input-base.type';
import {IconSearch} from '@tabler/icons-react';
import {IconSizeValues} from '@core/ui/theme/constants';

export const getTopSearchPrimaryInputSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			inputType: INPUT_TYPE.TEXT,
			name: 'search',
			placeholder: t('search'),
			leftSection: <IconSearch size={IconSizeValues.lg} />
		}
	];
};

export const getCandidateSearchPrimaryInputSchema = ({
	t
}: {
	t: (_key: string) => string;
}): InputSchema[] => {
	return [
		{
			...getTopSearchPrimaryInputSchema({t})[0],
			rightSection: <CandidateSearchTooltip />
		}
	];
};
