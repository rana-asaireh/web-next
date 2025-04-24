'use client';

import JbListPrimaryCardActionButtons from '@core/ui/components/jb-list-primary-card-action-buttons/jb-list-primary-card-action-buttons';
import {Flex} from '@mantine/core';
import useGetAllCheckboxClickedInCards from '@hooks/use-get-all-checkbox-clicked-in-cards';
import {IJobCardActionButton} from '@core/ui/components/jb-list-primary-card-action-buttons/models/jb-list-primary-card-actions-buttons.interface';
import JbSelectListItemsCheckbox from '@core/ui/components/jb-select-list-items-checkbox/jb-select-list-items-checkbox';
import {useSearchParams} from 'next/navigation';
import {DEFAULT_LIST_LIMIT} from '@core/constants/general';

const JbSelectAllAndCurrentPageButtonWrapper = ({
	actionsCard,
	listIds,
	pages,
	page
}: {
	actionsCard: IJobCardActionButton[];
	listIds: string[];
	pages?: number;
	page?: number;
}): React.ReactNode => {
	const {listIds: cardsSelectedId} = useGetAllCheckboxClickedInCards();
	const searchParams = useSearchParams();
	const limitItems = Number(searchParams.get('limit')) || DEFAULT_LIST_LIMIT;

	return (
		<Flex
			gap="sm"
			justify={{base: 'space-between', xxl: 'flex-start'}}
			align="center"
			wrap="wrap"
		>
			<JbSelectListItemsCheckbox
				pages={pages}
				limitItems={limitItems}
				listIds={listIds}
				page={page}
			/>
			{cardsSelectedId?.length > 0 && (
				<JbListPrimaryCardActionButtons
					actionsCardSchema={actionsCard}
				/>
			)}
		</Flex>
	);
};

export default JbSelectAllAndCurrentPageButtonWrapper;
