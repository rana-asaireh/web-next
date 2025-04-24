import {ITranslateFunction} from '@core/models/translation.interface';
import {IJbOption} from '@core/ui/components/models/input-base.interface';

export const getEmployeesStatusOptions = ({
	t
}: {
	t: ITranslateFunction;
}): IJbOption[] => {
	return [
		{id: 'all', value: 'all', label: t('all')},
		{id: 'active', value: 'active', label: t('active')},
		{id: 'inactive', value: 'deleted', label: t('inactive')},
		{id: 'pending', value: 'pending', label: t('pending')}
	];
};
