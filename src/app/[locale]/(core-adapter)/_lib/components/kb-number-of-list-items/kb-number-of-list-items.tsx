import React from 'react';
import {KbNumberOfListItems as KbNumberOfListItemsCore} from '@bloovo/web-core/ui';
import {usePathname, useSearchParams, useRouter} from 'next/navigation';

/**
 * Renders a component that displays a number of items selector.
 * It only appears if the total number of items is greater than 10.
 *
 * @param {object} props - The component's props.
 * @param {string} props.label - The label for the number of items selector.
 * @param {number} props.total - The total number of items available.
 * @returns {React.ReactElement} The rendered component or an empty fragment if the total is less than or equal to 10.
 *
 * @example
 * ```tsx
 * <KbNumberOfListItems label="Items per page" total={25} />
 * ```
 */

export const KbNumberOfListItems = ({
	label,
	total
}: {
	label: string;
	total: number;
	onChange?: () => void;
}): React.ReactElement => {
	return (
		<KbNumberOfListItemsCore
			label={label}
			total={total}
			pathname={usePathname()}
			searchParams={useSearchParams()}
			router={useRouter()}
		/>
	);
};
