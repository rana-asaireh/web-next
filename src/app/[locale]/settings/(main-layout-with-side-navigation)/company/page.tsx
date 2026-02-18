'use client';

import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {ReactNode} from 'react';
import CompanyItem from '@graduates/_lib/components/company/company-item';
import CompanyListHeader from '@graduates/_lib/components/company/company-list-header';
import CompanyListLoading from '@graduates/_lib/components/company/company-list-loading';
import CompanyFormModal from '@graduates/_lib/components/company/company-form-modal';
import useCompanyList from '@graduates/_lib/hooks/company/use-company-list';
import {COMPANIES} from '@graduates/_lib/constants/company.constant';

const CompaniesListPage = (): ReactNode => {
	const {
		data,
		isLoading,
		opened,
		selectedCompany,
		queryString,
		handleAdd,
		handleEdit,
		handleDelete,
		setIsModalOpened
	} = useCompanyList();

	//TODO: to be removed on api integration
	const companies = data?.docs?.length ? data.docs : COMPANIES;
	const totalDocs = data?.docs?.length ? data.totalDocs : COMPANIES.length;

	return (
		<>
			<KbPrimaryListLayout
				isLoading={isLoading}
				totalDocs={totalDocs}
				page={data?.page || 1}
				pages={data?.pages || 3}
				numberOfCards={data?.limit || 30}
				span={{base: 12, sm: 12, lg: 12}}
				headerSecondaryChildren={<CompanyListHeader onClickAdd={handleAdd} />}
				contentLoading={<CompanyListLoading />}
				searchResetConfig={{
					keepQueryParams: [],
					keysToRevalidate: []
				}}
				filterSchemaProps={{
					apiLink: '',
					filterSchema: []
				}}
			>
				{!!companies.length && (
					<SimpleGrid cols={1}>
						{companies.map((item) => (
							<CompanyItem key={item._id} company={item} onEdit={handleEdit} onDelete={handleDelete} />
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
