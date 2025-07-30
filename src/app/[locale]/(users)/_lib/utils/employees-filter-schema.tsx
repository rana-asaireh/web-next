import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption} from '@bloovo/web-core/ui';

export const getEmployeesStatusOptions = ({
	t
}: {
	t: ITranslateFunction;
}): IKbOption[] => {
	return [
		{id: 'all', value: 'all', label: t('all')},
		{id: 'active', value: 'active', label: t('active')},
		{id: 'inactive', value: 'deleted', label: t('inactive')},
		{id: 'pending', value: 'pending', label: t('pending')}
	];
};
