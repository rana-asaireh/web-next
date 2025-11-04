import {useCallback, useMemo} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {useDisclosure} from '@mantine/hooks';
import {
	IUseUsersListCardBadgesOptions,
	IUseUsersListCardBadgesReturn,
	IUserBadgeItem
} from '@settings/_lib/models/settings.users.interface';

/**
 * Composes UI state and helpers for displaying user badges on list cards.
 *
 * Behavior:
 * - Produces a localized modal title based on the provided variant.
 * - Exposes disclosure controls for a details modal (open/close/state).
 * - Slices the input data for inline display (first 3 items) and flags when more items exist.
 * - Resolves each chip title with locale when the badge is marked as fixed; otherwise falls back to name.
 *
 * i18n: Uses the `settings_users_list` namespace for translations.
 *
 * @param options - Hook options.
 * @param options.data - Full list of badge items to render.
 * @param options.variant - Variant that impacts labels (e.g., 'roles' or organizational structures).
 * @returns Render-ready state and callbacks for the badges section on user list cards.
 */
export const useUsersListCardBadges = ({
	data,
	variant
}: IUseUsersListCardBadgesOptions): IUseUsersListCardBadgesReturn => {
	const locale = useLocale();
	const t = useTranslations('settings_users_list');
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
	const getChipTitle = useCallback(
		(chipData: IUserBadgeItem) => {
			const {fixed, name} = chipData;

			return fixed
				? (getFieldTranslation({field: chipData, locale}) as string) ||
						name ||
						''
				: name || '';
		},
		[locale]
	);

	const dataToDisplay = useMemo(() => data.slice(0, 3), [data]);
	const hasMore = useMemo(() => data.length > 3, [data.length]);

	/**
	 * Bridges boolean control to Mantine's disclosure handlers.
	 *
	 * @param opened - Desired modal visibility state.
	 */
	const setShowViewDetailsModal = useCallback(
		(opened: boolean) => (opened ? openViewDetails() : closeViewDetails()),
		[openViewDetails, closeViewDetails]
	);

	const modalTitle = t(
		variant === 'roles' ? 'user_roles_title' : 'org_structures_title'
	);

	return {
		showViewDetailsModal,
		setShowViewDetailsModal,
		openViewDetails,
		closeViewDetails,
		data,
		dataToDisplay,
		hasMore,
		getChipTitle,
		modalTitle
	};
};
