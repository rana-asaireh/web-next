import {PrimaryFilterActions} from '../ui/components/jb-primary-filter/models/jb-primary-filter-actions.type';

export const PRIMARY_FILTER_ACTIONS: Record<string, PrimaryFilterActions> = {
	ENABLE_AND_SET_MAX_MIN: 'enableAndSetMaxMin',
	RESET_FIELD: 'resetField'
};

export const KEYS_TO_RESET_ON_RESET_FIELD_ACTION = [
	{
		key: 'grade',
		params: ['gradeFrom', 'gradeTo']
	}
];
