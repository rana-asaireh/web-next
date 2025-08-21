'use client';

import {IconMapPin} from '@tabler/icons-react';
import LookupsListWrapper from '@settings/_lib/components/lookups/lookups-list-wrapper/lookups-list-wrapper';
import {LOCATIONS_LINKS} from '@settings/_lib/constants/api';
import {useTranslations} from 'next-intl';
import {useLocationItemForm} from '@settings/_lib/components/dropdown-values/locations/location-form/hooks/use-location-item-form';
import {useState, use} from 'react';
import AddLocationItemForm from '@settings/_lib/components/dropdown-values/locations/location-form/add-location-item-form';

import EditLocationItemForm from '@settings/_lib/components/dropdown-values/locations/location-form/edit-location-item-form';
import {ILocation} from '@settings/_lib/models/locations-interface';
import {USER_PERMISSIONS} from '@users/_lib/constants/permissions';
import {IKbListCardItem, KbListSecondaryCard} from '@bloovo/web-core/ui';

const LocationsPage = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const searchParams = use(props.searchParams);
	const t = useTranslations('locations');
	const [openAddLocation, setOpenAddLocation] = useState(false);
	const [openEditLocation, setOpenEditLocation] = useState(false);
	const [locationItem, setLocationItem] = useState<
		IKbListCardItem | ILocation
	>();

	const {deleteLocationItem} = useLocationItemForm({t});

	const onClickDeleteButton = async ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}) => {
		await deleteLocationItem({
			restore: actionType != 'delete',
			locationId: item._id
		});
	};

	const onClickEditButton = async ({item}: {item: IKbListCardItem}) => {
		setLocationItem(item);
		setOpenEditLocation(true);
	};

	return (
		<>
			<LookupsListWrapper
				apiLink={LOCATIONS_LINKS.LOCATIONS_LIST}
				searchParams={searchParams}
				icon={<IconMapPin />}
				t={t}
				requiredPermissions={{
					add: [
						USER_PERMISSIONS.VIEW_LOCATIONS,
						USER_PERMISSIONS.ADD_LOCATIONS
					],
					edit: [
						USER_PERMISSIONS.VIEW_LOCATIONS,
						USER_PERMISSIONS.EDIT_LOCATIONS
					],
					deleteRestore: [
						USER_PERMISSIONS.VIEW_LOCATIONS,
						USER_PERMISSIONS.DELETE_RESTORE_LOCATIONS
					]
				}}
				onClickAddButton={() => setOpenAddLocation(true)}
				onClickDeleteButton={onClickDeleteButton}
				onClickEditButton={onClickEditButton}
				ListComponent={KbListSecondaryCard}
			/>
			{openAddLocation && (
				<AddLocationItemForm
					t={t}
					opened={openAddLocation}
					close={() => setOpenAddLocation(false)}
				/>
			)}
			{openEditLocation && (
				<EditLocationItemForm
					t={t}
					opened={openEditLocation}
					locationItem={locationItem as ILocation}
					close={() => setOpenEditLocation(false)}
				/>
			)}
		</>
	);
};

export default LocationsPage;
