import {IKbOption} from '@bloovo/web-core/ui';
import {DaynmicDocumentFilterStatusOptionsEnum} from '@settings/_lib/models/dynamic-documents-interface';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const getDynamicDocumentStatusSearchSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbOption[] => {
	return [
		{
			id: '1',
			label: t('all'),
			value: DaynmicDocumentFilterStatusOptionsEnum.ALL
		},
		{
			id: '2',
			label: t('active'),
			value: DaynmicDocumentFilterStatusOptionsEnum.ACTIVE
		},
		{
			id: '3',
			label: t('deleted'),
			value: DaynmicDocumentFilterStatusOptionsEnum.DELETED
		}
	];
};
