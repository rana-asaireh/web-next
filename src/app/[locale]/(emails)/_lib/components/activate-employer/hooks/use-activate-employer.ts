import {API_LINKS} from '@auth/_lib/constants/apis';
import {IconAlertCircle, IconCheckbox} from '@tabler/icons-react';
import {
	IGetActivateEmployerData,
	IUseActivateEmployer
} from '@emails/_lib/models/activate-employer.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {ADMIN_DEFAULT_ROUTE} from '@auth/_lib/route-guard-containers';

const useActivateEmployer = ({
	employerId
}: {
	employerId: string;
}): IUseActivateEmployer => {
	const {
		data,
		isLoading: activateEmployerLoading,
		error: errorActivateEmployer
	} = useKbFetch<{
		message: string;
	}>({
		url: API_LINKS.ACTIVATE_EMPLOYER_ACCOUNT(employerId)
	});

	const isActivateEmployerSuccessfully =
		!activateEmployerLoading && !errorActivateEmployer;

	const getActivateEmployerData = ({
		t
	}: {
		t: ITranslateFunction;
	}): IGetActivateEmployerData => {
		return {
			title: isActivateEmployerSuccessfully
				? t('activation_successfully')
				: t('activation_failed'),
			message:
				data?.message ||
				errorActivateEmployer?.message ||
				t('activation_failed_message'),
			color: isActivateEmployerSuccessfully
				? LAYOUT_COLORS.SUCCESS_COLOR
				: LAYOUT_COLORS.DANGER_COLOR,
			link: ADMIN_DEFAULT_ROUTE,
			IconComponent: isActivateEmployerSuccessfully
				? IconCheckbox
				: IconAlertCircle
		};
	};

	return {
		activateEmployerLoading,
		getActivateEmployerData
	};
};

export default useActivateEmployer;
