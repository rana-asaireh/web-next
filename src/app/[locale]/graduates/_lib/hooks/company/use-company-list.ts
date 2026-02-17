import {useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {modals} from '@mantine/modals';
import {ICompany, IUseCompanyListReturn} from '@graduates/_lib/models/company.interface';
import useGetCompanies from './use-get-companies';
import {useCompanyListActions} from './use-company-list-actions';

/**
 * Hook to manage the company list page state and logic.
 *
 * @returns {IUseCompanyListReturn} The state and methods for the company list page.
 */
const useCompanyList = (): IUseCompanyListReturn => {
	const t = useTranslations('company');
	const searchParams = useSearchParams();
	const queryString = searchParams.toString();
	const {data, isLoading} = useGetCompanies({queryString});
	const [opened, setOpened] = useState(false);
	const [selectedCompany, setSelectedCompany] = useState<ICompany | undefined>();

	const {onSubmit: submitAction} = useCompanyListActions({queryString});

	const handleAdd = () => {
		setSelectedCompany(undefined);
		setOpened(true);
	};

	const handleEdit = (company: ICompany) => {
		setSelectedCompany(company);
		setOpened(true);
	};

	const handleDelete = (company: ICompany) => {
		modals.openConfirmModal({
			title: t('delete_title'),
			children: t('delete_content', {name: company.name}),
			labels: {confirm: t('submit'), cancel: t('cancel')},
			onConfirm: async () => {
				await submitAction({
					formValue: company,
					actionType: 'delete'
				});
			}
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
		handleDelete,
		setIsModalOpened: setOpened
	};
};

export default useCompanyList;
