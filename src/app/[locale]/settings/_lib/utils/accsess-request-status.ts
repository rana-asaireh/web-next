import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption} from '@bloovo/web-core/ui';

export const getAccessStatusOptions = ({
	t
}: {
	t: ITranslateFunction;
}): IKbOption[] => {
	return [
		{id: 'all', value: 'null', label: t('all')},
		{
			id: 'pending',
			value: 'pending',
			label: t('pending')
		},
		{
			id: 'accepted',
			value: 'accepted',
			label: t('accepted')
		},
		{
			id: 'rejected',
			value: 'rejected',
			label: t('rejected')
		}
	];
};
