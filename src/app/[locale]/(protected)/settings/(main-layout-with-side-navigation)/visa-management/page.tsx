'use client';

import {Stack} from '@mantine/core';
import {useSearchParams} from 'next/navigation';
import VisaManagementList from '@settings/_lib/components/visa-management/visa-management-list';
import {useVisaManagementList} from '@settings/_lib/hooks/visa-management/use-visa-management-list';
import {useVisaManagement} from '@settings/_lib/hooks/visa-management/use-visa-management';
import {useTranslations} from 'next-intl';
import KbPrimaryListLayout from '@/app/[locale]/(theme)/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import VisaManagementHeaderButtons from '@settings/_lib/components/visa-management/visa-management-header-buttons';
import VisaManagementListLoading from '@settings/_lib/components/visa-management/visa-management-list-loading';
import {VISA_MANAGEMENT_LINKS} from '@settings/_lib/constants/api';

const VisaManagementListPageContent = (): React.ReactNode => {
	const searchParams = useSearchParams();
	useTranslations('visa_management');

	const initialFilter = searchParams.get('filter') || 'active';

	const {visaManagementListData, isLoadingVisaManagementList, visaManagementListError} = useVisaManagementList({
		defaultStatus: initialFilter
	});

	const {page, totalPages, docs} = visaManagementListData || {};

	const {navigateToCreate} = useVisaManagement({});

	return (
		<Stack>
			<KbPrimaryListLayout
				headerSecondaryChildren={<VisaManagementHeaderButtons onClickAddButton={navigateToCreate} />}
				error={visaManagementListError}
				isLoading={isLoadingVisaManagementList}
				page={page}
				pages={totalPages}
				totalDocs={docs?.length}
				contentLoading={<VisaManagementListLoading />}
				numberOfRightActions={3}
				searchCustomConfigs={{customSearchKey: 'visa_number'}}
				searchResetConfig={{
					keysToRevalidate: [VISA_MANAGEMENT_LINKS.GET_ALL_VISA_LIST]
				}}
			>
				<VisaManagementList visaManagementListData={visaManagementListData} />
			</KbPrimaryListLayout>
		</Stack>
	);
};

const VisaManagementPage = (): React.ReactNode => {
	return <VisaManagementListPageContent />;
};

export default VisaManagementPage;
