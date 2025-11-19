import {useMemo} from 'react';
import {useLocale} from 'next-intl';
import {getDataTranslation} from '@bloovo/web-core/utils';
import {useDisclosure} from '@mantine/hooks';
import {
	IUseUsersListCardBadgesOptions,
	IUseUsersListCardBadgesReturn
} from '@users/_lib/models/users-list.interface';
import {IRole} from '../models/user-data.interface';
import {ITranslatedEntity} from '@bloovo/web-core/ui';

/**
 * Composes UI state and helpers for displaying user badges on list cards.
 *
 * Behavior:
 * - Exposes disclosure controls for a details modal (open/close/state).
 * - Slices the input data for inline display (first 3 items) and flags when more items exist.
 * - Resolves each chip title with locale when the badge is marked as fixed; otherwise falls back to name.
 *
 * @param options - Hook options.
 * @param options.data - Full list of badge items to render.
 * @returns Render-ready state and callbacks for the badges section on user list cards.
 */
export const useAdminUserListCardBadges = ({
	data
}: IUseUsersListCardBadgesOptions): IUseUsersListCardBadgesReturn => {
	const locale = useLocale();
	const [
		showViewDetailsModal,
		{open: openViewDetails, close: closeViewDetails}
	] = useDisclosure(false);

	/**
	 * Derives a display title for a badge chip with locale awareness.
	 *
	 * If the badge item is fixed, attempts to localize via `getFieldTranslation` using the current locale,
	 * falling back to the item's name, then an empty string. For non-fixed items, returns the name or empty string.
	 *
	 * @param chipData - The badge item to resolve a title for.
	 * @returns Localized or fallback badge title.
	 */
	const getChipTitle = (chipData: IRole) => {
		const {fixed, name} = chipData;

		return fixed
			? (getDataTranslation({
				field: chipData as ITranslatedEntity,
				locale,
				defaultValue: name || '',
				translationName: 'name'
			}) as string)
			: name || '';
	};

	const dataToDisplay = useMemo(() => data.slice(0, 3), [data]);
	const hasMore = useMemo(() => data.length > 3, [data.length]);

	return {
		showViewDetailsModal,
		openViewDetails,
		closeViewDetails,
		data,
		dataToDisplay,
		hasMore,
		getChipTitle
	};
};
