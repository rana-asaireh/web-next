import {useState} from 'react';
import {useDisclosure} from '@mantine/hooks';
import {useSearchParams} from 'next/navigation';
import {ActionType} from '@core-adapter/_lib/model/form.type';
import {ICompany, ICompanyListResponse, IUseCompanyListReturn} from '@graduates/_lib/models/company.interface';
import {useCompanyListActions} from './use-company-list-actions';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {COMPANY_APIS} from '@graduates/_lib/constants/apis';

/**
 * Hook to manage the company list page state and logic.
 *
 * @returns {IUseCompanyListReturn} The state and methods for the company list page.
 */
const useCompanyList = (): IUseCompanyListReturn => {
	const searchParams = useSearchParams();
	const queryString = searchParams.toString();
	const {data, isLoading} = useKbFetch<ICompanyListResponse>({
		url: COMPANY_APIS.LIST({queryString})
	});
	({queryString});
	const [opened, {open, close}] = useDisclosure(false);
	const [selectedCompany, setSelectedCompany] = useState<ICompany | undefined>();
	const {onSubmit: submitAction} = useCompanyListActions({queryString});

	const handleAdd = () => {
		setSelectedCompany(undefined);
		open();
	};

	const handleEdit = (company: ICompany) => {
		setSelectedCompany(company);
		open();
	};

	const handleClickDeleteOrRestore = async ({actionType, company}: {actionType: string; company: ICompany}) => {
		await submitAction({
			formValue: company,
			actionType: actionType as ActionType
		});
	};

	return {
		data,
		isLoading,
		opened,
		selectedCompany,
		queryString,
		handleAdd,
		handleEdit,
		handleClickDeleteOrRestore,
		setIsModalOpened: close
	};
};

export default useCompanyList;
