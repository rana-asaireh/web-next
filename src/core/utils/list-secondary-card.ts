import {ITranslations} from '@core/ui/components/models/translation.interface';
import {IJbListCardItem} from '@/core/ui/components/jb-list-secondary-card/models/jb-list-secondary-card-interface';

export const getJbListSecondaryCardName = ({
	locale,
	item
}: {
	locale: string;
	item: IJbListCardItem;
}): string => {
	const localKey = locale.toUpperCase() as keyof ITranslations;

	return item?.translations?.[localKey]?.name || item?.name || '';
};
