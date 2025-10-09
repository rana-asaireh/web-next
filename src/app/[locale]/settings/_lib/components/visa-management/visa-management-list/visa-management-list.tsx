'use client';

import {SimpleGrid} from '@mantine/core';
import VisaManagementItem from '../visa-management-item/visa-management-item';
import {IVisaManagementListProps} from '@settings/_lib/models/visa-management.interface';

const VisaManagementList = ({
	visaManagementListData,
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

	return (
		<SimpleGrid cols={{base: 1, lg: 2}} spacing="sm">
			{visaItemsDocs?.map((visa) => (
				<VisaManagementItem
					key={visa._id}
					visaItem={visa}
					openDeleteModal={openDeleteModal}
					openRestoreModal={openRestoreModal}
					openViewDetailsModal={openViewDetailsModal}
				/>
			))}
		</SimpleGrid>
	);
};

export default VisaManagementList;
