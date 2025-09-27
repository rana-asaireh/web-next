import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption} from '@bloovo/web-core/ui';

export const RECORD_STATUS_OPTIONS = {
	ACTIVE: 'active',
	DELETED: 'deleted',
	ALL: 'all'
} as const;

export const getVisaStatusOptions = ({
	t
}: {
	t: ITranslateFunction;
}): IKbOption[] => [
	{
		id: RECORD_STATUS_OPTIONS.ALL,
		value: RECORD_STATUS_OPTIONS.ALL,
		label: t('all')
	},
	{
		id: RECORD_STATUS_OPTIONS.ACTIVE,
		value: RECORD_STATUS_OPTIONS.ACTIVE,
		label: t('active')
	},
	{
		id: RECORD_STATUS_OPTIONS.DELETED,
		value: RECORD_STATUS_OPTIONS.DELETED,
		label: t('deleted')
	}
];
