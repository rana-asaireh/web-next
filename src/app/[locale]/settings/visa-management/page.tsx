'use client';

import {Stack, Text} from '@mantine/core';
import {useSearchParams} from 'next/navigation';
import VisaManagementList from '../_lib/components/visa-management/visa-management-list/visa-management-list';
import {useVisaManagementList} from '../_lib/hooks/visa-management/use-visa-management-list';
import {useVisaManagement} from '../_lib/hooks/visa-management/use-visa-management';
import {useVisaManagementModal} from '../_lib/hooks/visa-management/use-visa-management-modal';
import {KbModal} from '@core-adapter/_lib/components/kb-modal/kb-modal';
import VisaDetailsModal from '../_lib/components/visa-management/visa-management-modals/visa-details-modal';
import {useTranslations} from 'next-intl';
import {MODAL_TYPE, TypeModal} from '@bloovo/web-core/ui';
import KbPrimaryListLayout from '@/app/[locale]/(theme)/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import VisaManagementHeaderButtons from '@settings/_lib/components/visa-management/visa-management-header/visa-management-header-buttons';
import VisaManagementListLoading from '../_lib/components/visa-management/visa-management-list-loading/visa-management-list-loading';

const VisaManagementListPageContent = (): React.ReactNode => {
	const searchParams = useSearchParams();
	const t = useTranslations('settings_visa_management');

	const initialFilter = searchParams.get('filter') || 'active';

	const {
		visaManagementListData,
		isLoadingVisaManagementList,
		visaManagementListError
	} = useVisaManagementList({
		defaultStatus: initialFilter
	});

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
				page={visaManagementListData?.page}
				pages={visaManagementListData?.totalPages}
				totalDocs={visaManagementListData?.docs?.length}
				contentLoading={<VisaManagementListLoading />}
				numberOfRightActions={3}
			>
				<VisaManagementList
					visaManagementListData={visaManagementListData}
					openDeleteModal={openDeleteModal}
					openRestoreModal={openRestoreModal}
					openViewDetailsModal={openViewDetailsModal}
				/>
			</KbPrimaryListLayout>

			{/* Confirmation Modals */}
			{selectedVisa && (
				<>
					<KbModal
						opened={showDeleteModal}
						setOpened={() => openDeleteModal(selectedVisa)}
						modalSchema={{
							title: t('delete_visa_confirmation_title'),
							closeLabel: t('close'),
							type: MODAL_TYPE.DANGER as TypeModal,
							closeIcon: true
						}}
						onSubmitClick={() =>
							deleteVisa({
								visaId: selectedVisa._id,
								restore: false,
								t
							})
						}
						onCloseModal={closeDeleteModal}
						isModalFooterDisabled={loading}
						allowedUserTypes={[]}
					>
						<Text size="sm">{t('delete_visa_confirmation')}</Text>
					</KbModal>

					<KbModal
						opened={showRestoreModal}
						setOpened={() => openRestoreModal(selectedVisa)}
						modalSchema={{
							title: t('restore_visa_confirmation_title'),
							closeLabel: t('close'),
							type: MODAL_TYPE.DANGER as TypeModal,
							closeIcon: true
						}}
						onSubmitClick={() =>
							deleteVisa({
								visaId: selectedVisa._id,
								restore: true,
								t
							})
						}
						onCloseModal={closeRestoreModal}
						isModalFooterDisabled={loading}
						allowedUserTypes={[]}
					>
						<Text size="sm">{t('restore_visa_confirmation')}</Text>
					</KbModal>

					<VisaDetailsModal
						opened={showViewDetailsModal}
						onClose={closeViewDetailsModal}
						visaItem={selectedVisa}
						setOpened={() => openViewDetailsModal(selectedVisa)}
					/>
				</>
			)}
		</Stack>
	);
};

const VisaManagementPage = (): React.ReactNode => {
	return <VisaManagementListPageContent />;
};

export default VisaManagementPage;
