'use client';

import {Stack} from '@mantine/core';
import {useSearchParams} from 'next/navigation';
import VisaManagementList from '../_lib/components/visa-management/visa-management-list/visa-management-list';
import {useVisaManagementList} from '../_lib/hooks/visa-management/use-visa-management-list';
import {useVisaManagement} from '../_lib/hooks/visa-management/use-visa-management';
import {useVisaManagementModal} from '../_lib/hooks/visa-management/use-visa-management-modal';
import {useTranslations} from 'next-intl';
import KbPrimaryListLayout from '@/app/[locale]/(theme)/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import VisaManagementHeaderButtons from '@settings/_lib/components/visa-management/visa-management-header/visa-management-header-buttons';
import VisaManagementListLoading from '../_lib/components/visa-management/visa-management-list-loading/visa-management-list-loading';
import VisaManagementModals from '../_lib/components/visa-management/visa-management-modals/visa-management-modals';

const VisaManagementListPageContent = (): React.ReactNode => {
	const searchParams = useSearchParams();
	useTranslations('settings_visa_management');

	const initialFilter = searchParams.get('filter') || 'active';

	const {
		visaManagementListData,
		isLoadingVisaManagementList,
		visaManagementListError
	} = useVisaManagementList({
		defaultStatus: initialFilter
	});

	const {page, totalPages, docs} = visaManagementListData || {};

	const {
		showDeleteModal,
		showRestoreModal,
		showViewDetailsModal,
		selectedVisa,
		closeDeleteModal,
		closeRestoreModal,
		closeViewDetailsModal,
		openDeleteModal,
		openRestoreModal,
		openViewDetailsModal
	} = useVisaManagementModal();

	const {navigateToCreate, deleteVisa, loading} = useVisaManagement({
		closeDeleteModal,
		closeRestoreModal
	});

	return (
		<Stack>
			<KbPrimaryListLayout
				headerSecondaryChildren={
					<VisaManagementHeaderButtons
						onClickAddButton={navigateToCreate}
					/>
				}
				error={visaManagementListError}
				isLoading={isLoadingVisaManagementList}
				page={page}
				pages={totalPages}
				totalDocs={docs?.length}
				contentLoading={<VisaManagementListLoading />}
				numberOfRightActions={3}
				searchCustomConfigs={{customSearchKey: 'visa_number'}}
			>
				<VisaManagementList
					visaManagementListData={visaManagementListData}
					openDeleteModal={openDeleteModal}
					openRestoreModal={openRestoreModal}
					openViewDetailsModal={openViewDetailsModal}
				/>
			</KbPrimaryListLayout>

			{/* Confirmation Modals */}
			<VisaManagementModals
				showDeleteModal={showDeleteModal}
				showRestoreModal={showRestoreModal}
				showViewDetailsModal={showViewDetailsModal}
				selectedVisa={selectedVisa}
				closeDeleteModal={closeDeleteModal}
				closeRestoreModal={closeRestoreModal}
				closeViewDetailsModal={closeViewDetailsModal}
				openDeleteModal={openDeleteModal}
				openRestoreModal={openRestoreModal}
				openViewDetailsModal={openViewDetailsModal}
				deleteVisa={deleteVisa}
				loading={loading}
			/>
		</Stack>
	);
};

const VisaManagementPage = (): React.ReactNode => {
	return <VisaManagementListPageContent />;
};

export default VisaManagementPage;
