'use client';

import React, {useEffect} from 'react';
import JbInputsRenderer from '@core/ui/components/jb-inputs-renderer/jb-inputs-renderer';
import {
	getSelectAllListItemsPagesCheckboxSchema,
	getSelectListItemsCheckboxSchema
} from '@core/utils/select-list-items-checkbox';
import {useTranslations} from 'next-intl';
import useSelectListItemsCheckbox from '@core/ui/components/jb-select-list-items-checkbox/hooks/use-select-list-items-checkbox';
import {Group} from '@mantine/core';
import useGetSelectAllPagesCheckbox from '@hooks/use-get-select-all-pages-checkbox';

const JbSelectListItemsCheckbox = ({
	listIds,
	page,
	pages,
	limitItems
}: {
	listIds: string[];
	page?: number;
	pages?: number;
	limitItems?: number;
}): React.ReactNode => {
	const t = useTranslations('jobs');
	const {manageCardCheckboxSelection} = useSelectListItemsCheckbox();
	const {isSelectAllPagesSelected} = useGetSelectAllPagesCheckbox();
	const selectAllItemsCheckboxSchema = getSelectListItemsCheckboxSchema({t});
	const selectAllListItemsPagesCheckboxSchema =
		getSelectAllListItemsPagesCheckboxSchema({t});
	const isListItemsNotEmpty = listIds?.length > 0;

	// Move manageCardCheckboxSelection into a useEffect to prevent calling it during render
	useEffect(() => {
		// Only call manageCardCheckboxSelection if `listIds` or `page` changes
		if (listIds && page !== undefined) {
			manageCardCheckboxSelection({listIds, page, limitItems});
		}
	}, [listIds, page, limitItems, manageCardCheckboxSelection]); // Dependency array to trigger effect when these values change

	return (
		<Group>
			{isListItemsNotEmpty && (
				<>
					{!isSelectAllPagesSelected && (
						<JbInputsRenderer
							inputSchema={selectAllItemsCheckboxSchema}
						/>
					)}
					{pages && pages > 1 && (
						<JbInputsRenderer
							inputSchema={selectAllListItemsPagesCheckboxSchema}
						/>
					)}
				</>
			)}
		</Group>
	);
};

export default JbSelectListItemsCheckbox;
