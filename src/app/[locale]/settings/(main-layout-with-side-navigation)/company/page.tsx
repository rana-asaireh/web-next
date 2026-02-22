'use client';

import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {ReactNode} from 'react';
import CompanyItem from '@graduates/_lib/components/company/company-item';
import CompanyListHeader from '@graduates/_lib/components/company/company-list-header';
import CompanyListLoading from '@graduates/_lib/components/company/company-list-loading';
import CompanyFormModal from '@graduates/_lib/components/company/company-form-modal';
import useCompanyList from '@graduates/_lib/hooks/company/use-company-list';
import {COMPANY_APIS} from '@graduates/_lib/constants/apis';

const CompaniesListPage = (): ReactNode => {
	const {
		data,
		isLoading,
		opened,
		selectedCompany,
		queryString,
		handleAdd,
		handleEdit,
		handleClickDeleteOrRestore,
		setIsModalOpened
	} = useCompanyList();

	return (
		<>
			<KbPrimaryListLayout
				isLoading={isLoading}
				totalDocs={data?.totalDocs}
				page={data?.page || 1}
				pages={data?.pages || 1}
				numberOfCards={data?.limit || 30}
				headerSecondaryChildren={<CompanyListHeader onClickAdd={handleAdd} />}
				contentLoading={<CompanyListLoading />}
				searchResetConfig={{
					keysToRevalidate: [COMPANY_APIS.LIST({queryString})]
				}}
			>
				{!!data?.docs.length && (
					<SimpleGrid cols={1}>
						{data.docs.map((item) => (
							<CompanyItem
								key={item._id}
								company={item}
								onEdit={handleEdit}
								onClickDeleteOrRestore={handleClickDeleteOrRestore}
							/>
						))}
					</SimpleGrid>
				)}
			</KbPrimaryListLayout>

			<CompanyFormModal
				opened={opened}
				onClose={() => setIsModalOpened(false)}
				company={selectedCompany}
				queryString={queryString}
			/>
		</>
	);
};

export default CompaniesListPage;
