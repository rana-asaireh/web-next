import {useRouter} from 'next/navigation';
import {ORG_STRUCTURE_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {TranslationValues, useTranslations} from 'next-intl';
import {kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {
	IOrgStructure,
	IOrgStructureActionsHookReturn,
	IUseOrgStructureActions
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {SETTINGS_ORGANIZATIONS_PERMISSIONS} from '@settings/_lib/permissions/settings.organizations.permissions';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const useOrgStructureActions = (): IUseOrgStructureActions => {
	const router = useRouter();

	const onClickEdit = (org: IOrgStructure) => {
		router.push(ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE_UPDATE.replace('[id]', org._id));
	};

	const onClickAddButton = () => {
		router.push(getRouteWithLocale({route: ORG_STRUCTURE_SETTINGS_ROUTES.CREATE_ORG_STRUCTURE}));
	};

	return {
		onClickEdit,
		onClickAddButton
	};
};

export const useOrgStructureItemActions = ({org}: {org?: IOrgStructure}): IOrgStructureActionsHookReturn => {
	const t = useTranslations('org_structure_settings');

	async function handleOrgStructureAction({actionType}: {actionType: string}) {
		const actions = orgStructureCardActions(t, org);
		await actions[actionType as keyof typeof actions]();

		await revalidateByBaseApiKeys({
			keysToRevalidate: [ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE]
		});
	}

	function orgStructureCardActions(t: ITranslateFunction, org?: IOrgStructure) {
		const orgId = org?._id ?? '';
		const orgName = org?.name ?? '';

		return {
			delete: async () => {
				await kbFetch(ORG_STRUCTURE_API_LINKS.DELETE_ORG_STRUCTURE({id: orgId, restore: false}), {
					method: 'DELETE'
				});
				showSuccessToast({
					message: t('delete_success_message', {name: orgName})
				});
			},
			restore: async () => {
				await kbFetch(ORG_STRUCTURE_API_LINKS.DELETE_ORG_STRUCTURE({id: orgId, restore: true}), {
					method: 'DELETE'
				});
				showSuccessToast({
					message: t('restore_success_message', {name: orgName})
				});
			}
		};
	}

	const getModalTranslations = (key: string, values?: TranslationValues) => {
		const orgName = org?.name ?? '';
		const overrides: Record<string, () => string> = {
			delete_content: () => t('delete_content', {name: orgName}),
			restore_content: () => t('restore_content', {name: orgName})
		};

		return overrides[key]?.() ?? t(key, values);
	};

	const requiredPermissions = {
		add: SETTINGS_ORGANIZATIONS_PERMISSIONS.canCreateOrganization().requiredPermissions ?? [],
		edit: SETTINGS_ORGANIZATIONS_PERMISSIONS.canUpdateOrganization().requiredPermissions ?? [],
		deleteRestore: SETTINGS_ORGANIZATIONS_PERMISSIONS.canDeleteOrganization().requiredPermissions ?? []
	};

	return {
		requiredPermissions,
		handleOrgStructureAction,
		getModalTranslations
	};
};
