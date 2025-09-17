import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbOption} from '@bloovo/web-core/ui';

export const RECORD_STATUS_OPTIONS = {
	ACTIVE: 'active',
	DELETED: 'deleted',
	ALL: 'all'
} as const;

export const getStatusOptions = ({t}: {t: ITranslateFunction}): IKbOption[] => [
	{
		id: RECORD_STATUS_OPTIONS.ALL,
		label: t('all'),
		value: RECORD_STATUS_OPTIONS.ALL
	},
	{
		id: RECORD_STATUS_OPTIONS.ACTIVE,
		label: t('active'),
		value: RECORD_STATUS_OPTIONS.ACTIVE
	},
	{
		id: RECORD_STATUS_OPTIONS.DELETED,
		label: t('deleted'),
		value: RECORD_STATUS_OPTIONS.DELETED
	}
];
