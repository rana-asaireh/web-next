'use client';

import {Grid, GridCol} from '@mantine/core';
import VisaManagementItem from '../visa-management-item/visa-management-item';
import VisaManagementListLoading from '../visa-management-list-loading/visa-management-list-loading';
import {IVisaManagementListProps} from '@settings/_lib/models/visa-management.interface';

const VisaManagementList = ({
	visaManagementListData,
	isLoadingVisaManagementList,
	openDeleteModal,
	openRestoreModal,
	openViewDetailsModal
}: IVisaManagementListProps): React.ReactNode => {
	const {docs: visaItemsDocs} = visaManagementListData || {
		docs: [],
		totalPages: 0,
		page: 1,
		totalDocs: 0
	};
	if (isLoadingVisaManagementList) {
		return <VisaManagementListLoading />;
	}

	return (
		<Grid>
			{visaItemsDocs?.map((visa) => (
				<GridCol key={visa._id} span={{base: 12, lg: 6}}>
					<VisaManagementItem
						visaItem={visa}
						openDeleteModal={openDeleteModal}
						openRestoreModal={openRestoreModal}
						openViewDetailsModal={openViewDetailsModal}
					/>
				</GridCol>
			))}
		</Grid>
	);
};

export default VisaManagementList;
