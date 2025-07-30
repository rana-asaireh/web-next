import {useState} from 'react';
import {IUseEmployersActions} from '@users/_lib/models/employers.interface';
import {IEmployer} from '@users/_lib/models/employers.interface';
import {IEmployee} from '@users/_lib/models/employee.interface';
import {revalidateEmployersListAfterActivation} from '@users/_lib/utils/employers';
import {EMPLOYERS_APIS} from '@users/_lib/constants/apis';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import useCompanyData from '@users/_lib/hooks/use-company-data';

const useEmployerActions = ({
	employer,
	queryString,
	t
}: {
	employer: IEmployer;
	queryString?: string;
	t: ITranslateFunction;
}): IUseEmployersActions => {
	const [isActivationModalOpen, setIsActivationModalOpen] = useState(false);
	const [isLoadingAction, setLoadingAction] = useState(false);
	const {getTranslatedCompanyName} = useCompanyData();
	const companyName = getTranslatedCompanyName({
		companyName: employer?.translations
	});
	const handleActivationModal = () => {
		setIsActivationModalOpen(!isActivationModalOpen);
	};
	const handleEmployerActivation = async () => {
		setLoadingAction(true);
		try {
			await kbFetch<IEmployee>(
				`${EMPLOYERS_APIS.EMPLOYER_ACTIVATION(employer?._id)}`
			);
			await revalidateEmployersListAfterActivation({queryString});
			showSuccessToast({
				title: t('employer_activated'),
				message: t('employer_activated_message', {
					name: companyName
				})
			});
			handleActivationModal();
		} finally {
			setLoadingAction(false);
		}
	};

	return {
		handleActivationModal,
		handleEmployerActivation,
		isActivationModalOpen,
		isLoadingAction
	};
};

export default useEmployerActions;
