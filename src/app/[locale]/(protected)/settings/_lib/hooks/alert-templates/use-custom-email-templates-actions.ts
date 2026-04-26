import {useTranslations} from 'next-intl';
import {IKbListSecondaryCardActions, IKbListCardItem} from '@bloovo/web-core/ui';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {FieldValues} from 'react-hook-form';
import {ALERT_TEMPLATES_PERMISSIONS} from '@settings/_lib/permissions/settings.alert-templates.permssions';
import {ALERT_TEMPLATES_API_LINKS} from '@settings/_lib/constants/api';
import {ALERT_TEMPLATES_USAGE_TAB_VALUES} from '@settings/_lib/constants/alert-templates.constant';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {
	IEmailTemplate,
	IUseCustomEmailTemplatesActions,
	EmailTemplateFormActionHandlers
} from '@settings/_lib/models/alert-templates/alert-templates.interface';

export const useCustomEmailTemplatesActions = (): IUseCustomEmailTemplatesActions => {
	const t = useTranslations('alert_templates');

	const requiredPermissions: IKbListSecondaryCardActions['requiredPermissions'] = {
		add: ALERT_TEMPLATES_PERMISSIONS.canViewAlertTemplates().requiredPermissions ?? [],
		edit: [],
		deleteRestore: ALERT_TEMPLATES_PERMISSIONS.canViewAlertTemplates().requiredPermissions ?? []
	};

	const buildTemplateActionsItem = ({
		_id,
		name,
		translations,
		deleted
	}: IEmailTemplate): IKbListSecondaryCardActions['item'] => {
		return {
			_id,
			type: 'custom_email_template',
			name,
			translations: translations ?? {},
			canDeleted: !deleted,
			canRestore: !!deleted,
			canEdit: false
		} as IKbListSecondaryCardActions['item'];
	};

	const handleEmailTemplateActions = ({
		id,
		alertType
	}: {
		id?: string;
		alertType?: string;
	}): EmailTemplateFormActionHandlers => {
		return {
			create: async ({...payload}: FieldValues) => {
				return kbFetch<IEmailTemplate>(ALERT_TEMPLATES_API_LINKS.CREATE_TEMPLATE, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: FieldValues) => {
				const endpoint = getUpdateEndpoint({id: id!, alertType});
				await kbFetch(endpoint, {
					method: 'PUT',
					payload
				});
			},
			delete: async () => {
				await kbFetch(ALERT_TEMPLATES_API_LINKS.DELETE_RESTORE_TEMPLATE({templateId: id!, restore: false}), {
					method: 'DELETE'
				});
			},
			restore: async () => {
				await kbFetch(ALERT_TEMPLATES_API_LINKS.DELETE_RESTORE_TEMPLATE({templateId: id!, restore: true}), {
					method: 'DELETE'
				});
			}
		};
	};

	const getUpdateEndpoint = ({id, alertType}: {id: string; alertType?: string}): string => {
		if (alertType === ALERT_TEMPLATES_USAGE_TAB_VALUES.SMS_TEMPLATES) {
			return ALERT_TEMPLATES_API_LINKS.UPDATE_SMS_TEMPLATE(id);
		}
		if (alertType === ALERT_TEMPLATES_USAGE_TAB_VALUES.NOTIFICATIONS_TEMPLATES) {
			return ALERT_TEMPLATES_API_LINKS.UPDATE_NOTIFICATION_TEMPLATE(id);
		}

		return ALERT_TEMPLATES_API_LINKS.UPDATE_EMAIL_TEMPLATE(id);
	};

	const successMessages: Record<string, string> = {
		delete: t('template_deleted_successfully'),
		restore: t('template_restored_successfully')
	};

	const handleCustomEmailActions = async ({
		actionType,
		item
	}: {
		actionType: string;
		item: IKbListCardItem;
	}): Promise<void> => {
		const actions = handleEmailTemplateActions({id: item._id});
		await actions[actionType as keyof FormActionHandlers]({...item});

		showSuccessToast({message: successMessages[actionType]});

		await revalidateByBaseApiKeys({
			keysToRevalidate: [ALERT_TEMPLATES_API_LINKS.CUSTOM_TEMPLATES]
		});
	};

	return {
		requiredPermissions,
		buildTemplateActionsItem,
		handleCustomEmailActions,
		handleEmailTemplateActions
	};
};
