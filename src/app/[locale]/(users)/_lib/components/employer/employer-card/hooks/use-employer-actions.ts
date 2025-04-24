import {useState} from 'react';
import {ITranslateFunction} from '@core/models/translation.interface';
import {IUseEmployersActions} from '@users/_lib/models/employers.interface';
import {IEmployer} from '@users/_lib/models/employers.interface';
import {jbFetch} from '@core/utils/http/jb-fetch';
import {IEmployee} from '@users/_lib/models/employee.interface';
import {showSuccessToast} from '@core/utils/notifications';
import {revalidateEmployersListAfterActivation} from '@users/_lib/utils/employers';
import {EMPLOYERS_API_LINKS} from '@users/_lib/constants/apis';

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

	const handleActivationModal = () => {
		setIsActivationModalOpen(!isActivationModalOpen);
	};
	const handleEmployerActivation = async () => {
		setLoadingAction(true);
		try {
			await jbFetch<IEmployee>(
				`${EMPLOYERS_API_LINKS.EMPLOYER_ACTIVATION(employer?._id)}`
			);
			await revalidateEmployersListAfterActivation({queryString});
			showSuccessToast({
				title: t('employer_activated'),
				message: t('employer_activated_message', {
					name: employer.companyName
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
