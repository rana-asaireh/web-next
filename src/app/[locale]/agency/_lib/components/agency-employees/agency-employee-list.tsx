import React from 'react';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {IAgencyEmployee, IAgencyEmployeeListProps} from '@agency/_lib/models/agency-employee.interface';
import useAgencyEmployeeList from '@agency/_lib/hooks/use-agency-employee-list';
import {AGENCY_EMPLOYEE_APIS} from '@agency/_lib/constants/apis';
import AgencyEmployeeListHeader from './agency-employee-list-header';
import AgencyEmployeeListLoading from './agency-employee-list-loading';
import EmployeeFormModal from '@agency/_lib/components/agency-employees/employee-form-modal';
import AgencyEmployeeItem from '@agency/_lib/components/agency-employees/agency-employee-item';

export const AgencyEmployeeList = ({agencyId}: IAgencyEmployeeListProps): React.ReactNode => {
	const {
		employeeList,
		isLoading,
		agencyEmployeeRequiredPermissions,
		onClickEditButton,
		selectedEmployee,
		employeeFormOpened,
		openEmployeeForm,
		onCloseEmployeeForm,
		onClickDeleteButton,
		isDeleteSubmitting
	} = useAgencyEmployeeList({
		agencyId
	});

	const {page, totalPages, totalDocs, docs: employeeDocs = []} = employeeList || {};

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<AgencyEmployeeListHeader openEmployeeForm={openEmployeeForm} />}
			page={page}
			pages={totalPages}
			isLoading={isLoading}
			totalDocs={totalDocs}
			numberOfRightActions={2}
			contentLoading={<AgencyEmployeeListLoading />}
			searchResetConfig={{keysToRevalidate: [AGENCY_EMPLOYEE_APIS.GET_AGENCY_EMPLOYEE_APIS]}}
			searchCustomConfigs={{customSearchKey: 'query'}}
		>
			<SimpleGrid cols={{base: 1, lg: 2}}>
				{employeeDocs?.map((item: IAgencyEmployee) => (
					<AgencyEmployeeItem
						key={item._id}
						employee={item}
						requiredPermissions={agencyEmployeeRequiredPermissions}
						onClickEditButton={onClickEditButton}
						onClickDeleteButton={onClickDeleteButton}
						isDeleteSubmitting={isDeleteSubmitting}
					/>
				))}
			</SimpleGrid>
			<EmployeeFormModal
				opened={employeeFormOpened}
				onClose={onCloseEmployeeForm}
				employee={selectedEmployee}
				agencyId={agencyId}
			/>
		</KbPrimaryListLayout>
	);
};
