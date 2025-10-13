'use client';

import LookupsListHeader from '../lookups-list-header/lookups-list-header';
import {
	ILookupListWrapperProps,
	ILookup
} from '@settings/_lib/models/lookups.interface';
import {useLookupListWrapper} from '@settings/_lib/hooks/use-lookup-list-wrapper';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import DraggableLookupsList from '../draggable-lookups-list/draggable-lookups-list';
import LookupsCustomItemCardLoading from '../lookups-custom-item-card/lookups-custom-item-card-loading';

const EducationalLevelsListWrapper = ({
	searchParams,
	icon,
	requiredPermissions,
	t,
	onClickAddButton,
	onClickEditButton,
	onClickDeleteButton,
	onReorder
}: ILookupListWrapperProps): React.ReactNode => {
	const {
		data,
		url,
		isLoading,
		lookupDocsList,
		items,
		setItems,
		buildLookupItemSchema
	} = useLookupListWrapper({
		searchParams,
		icon,
		requiredPermissions,
		listOrder: 'order:asc',
		t,
		onClickEditButton,
		onClickDeleteButton
	});

	const onHandleReorder = ({
		newItems,
		originalItems
	}: {
		newItems: ILookup[];
		originalItems: ILookup[];
	}) => {
		setItems(newItems);
		if (onReorder)
			onReorder({
				newItems,
				originalItems
			});
	};

	return (
		<KbPrimaryListLayout
			isLoading={isLoading}
			totalDocs={lookupDocsList?.length}
			page={data?.page}
			pages={data?.pages}
			span={{base: 12}}
			searchCustomConfigs={{customSearchKey: 'search'}}
			searchResetConfig={{
				keepQueryParams: ['record_status'],
				canReset: true
			}}
			contentLoading={<LookupsCustomItemCardLoading />}
			headerSecondaryChildren={
				<LookupsListHeader
					t={t}
					onClickAddButton={onClickAddButton}
					revalidateApiKey={url as string}
				/>
			}
		>
			<DraggableLookupsList
				isLoading={isLoading}
				items={items}
				lookupDocsList={lookupDocsList}
				buildLookupItemSchema={buildLookupItemSchema}
				onHandleReorder={onHandleReorder}
			/>
		</KbPrimaryListLayout>
	);
};

export default EducationalLevelsListWrapper;
