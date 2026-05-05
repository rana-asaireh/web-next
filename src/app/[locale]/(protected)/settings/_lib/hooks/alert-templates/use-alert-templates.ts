import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {IEmailsTemplates, IUseAlertTemplates} from '@settings/_lib/models/alert-templates/alert-templates.interface';
import {ALERT_TEMPLATES_API_LINKS} from '@settings/_lib/constants/api';

export const useAlertTemplates = (): IUseAlertTemplates => {
	const {
		data: emailTemplates,
		isLoading: isLoadingEmailTemplates,
		error: emailTemplatesError
	} = useKbFetch<IEmailsTemplates>({
		url: ALERT_TEMPLATES_API_LINKS.EMAIL_TEMPLATES
	});

	const {
		data: customTemplates,
		isLoading: isLoadingCustomTemplates,
		error: customTemplatesError
	} = useKbFetch<IEmailsTemplates>({
		url: ALERT_TEMPLATES_API_LINKS.CUSTOM_TEMPLATES
	});

	return {
		emailTemplates,
		customTemplates,
		isLoadingEmailTemplates,
		isLoadingCustomTemplates,
		emailTemplatesError,
		customTemplatesError
	};
};
