import {useTranslations} from 'next-intl';
import {IKbListSecondaryCardActions, IKbListCardItem} from '@bloovo/web-core/ui';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {FieldValues} from 'react-hook-form';
import {ALERT_TEMPLATES_PERMISSIONS} from '@settings/_lib/permissions/settings.alert-templates.permssions';
import {ALERT_TEMPLATES_API_LINKS} from '@settings/_lib/constants/api';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {FormActionHandlers} from '@core-adapter/_lib/model/form.type';
import {
	IEmailTemplate,
	IUseCustomEmailTemplatesActions
} from '@settings/_lib/models/alert-templates/alert-templates.interface';

export const useCustomEmailTemplatesActions = (): IUseCustomEmailTemplatesActions => {
	const t = useTranslations('alert_templates');

	const requiredPermissions: IKbListSecondaryCardActions['requiredPermissions'] = {
		add: ALERT_TEMPLATES_PERMISSIONS.canViewAlertTemplates().requiredPermissions ?? [],
		edit: [],
		deleteRestore: ALERT_TEMPLATES_PERMISSIONS.canViewAlertTemplates().requiredPermissions ?? []
	};

	const buildTemplateActionsItem = (template: IEmailTemplate): IKbListSecondaryCardActions['item'] => {
		return {
			_id: template._id,
			type: 'custom_email_template',
			name: template.name,
			translations: template.translations ?? {},
			canDeleted: !template.deleted,
			canRestore: !!template.deleted,
			canEdit: false
		} as IKbListSecondaryCardActions['item'];
	};

	const handleEmailTemplateActions = ({id}: {id?: string}): FormActionHandlers => {
		return {
			create: async ({...payload}: FieldValues) => {
				await kbFetch(ALERT_TEMPLATES_API_LINKS.CREATE_TEMPLATE, {
					method: 'POST',
					payload
				});
			},
			update: async ({...payload}: FieldValues) => {
				await kbFetch(ALERT_TEMPLATES_API_LINKS.UPDATE_TEMPLATE(id!), {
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
