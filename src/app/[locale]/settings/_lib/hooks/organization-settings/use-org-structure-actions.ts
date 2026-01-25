import {downloadFile, kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {useParams, useRouter} from 'next/navigation';
import {ORG_STRUCTURE_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {TranslationValues, useTranslations} from 'next-intl';
import {
	IOrgStructure,
	IOrgStructureActionsHookReturn,
	IUseOrgStructureActions
} from '@settings/_lib/models/org-structure/org-structure.interface';
import {SETTINGS_ORGANIZATIONS_PERMISSIONS} from '@settings/_lib/permissions/settings.organizations.permissions';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {useTransition} from 'react';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const useOrgStructureHeaderButtonsActions = (): IUseOrgStructureActions => {
	const router = useRouter();
	const [isDownloadingOrganizationSettingsTemplate, startTransition] = useTransition();
	const params = useParams();
	const orgId = params?.id as string | undefined;

	const onClickEdit = (org: IOrgStructure) => {
		router.push(
			getRouteWithLocale({
				route: !!orgId
					? ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE_UPDATE.replace('[id]', org._id)
					: ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE_UNITS_UPDATE.replace('[id]', org._id)
			})
		);
	};

	const onClickAddButton = () => {
		router.push(getRouteWithLocale({route: ORG_STRUCTURE_SETTINGS_ROUTES.CREATE_ORG_STRUCTURE}));
	};

	const onClickDownloadTemplateButton = () => {
		startTransition(async () => {
			const {file_key} = await kbFetch<{file_key: string}>(
				ORG_STRUCTURE_API_LINKS.DOWNLOAD_ORG_STRUCTURE_TEMPLATE
			);
			if (file_key) {
				const fileUrl = `/be-api/${(FILE_API_CONFIG.getFileUrl as string).replace('{id}', file_key)}`;
				await downloadFile({
					fileUrl,
					fileName: 'org-structure-template.xlsx'
				});
			}
		});
	};

	return {
		isDownloadingOrganizationSettingsTemplate,
		onClickEdit,
		onClickAddButton,
		onClickDownloadTemplateButton
	};
};

export const useOrgStructureItemActions = ({org}: {org?: IOrgStructure}): IOrgStructureActionsHookReturn => {
	const t = useTranslations('org_structure_settings');

	const successMessageKeyMap = {
		delete: 'delete_success_message',
		restore: 'restore_success_message'
	};

	async function handleOrgStructureAction({actionType}: {actionType: string}) {
		const actions = orgStructureActions({org});
		await actions[actionType as keyof typeof actions]();

		await revalidateByBaseApiKeys({
			keysToRevalidate: [ORG_STRUCTURE_API_LINKS.GET_ORG_STRUCTURE]
		});

		showSuccessToast({
			message: t(successMessageKeyMap[actionType as keyof typeof successMessageKeyMap], {name: org?.name ?? ''})
		});
	}

	function orgStructureActions({org}: {org?: IOrgStructure}) {
		const orgId = org?._id ?? '';

		return {
			delete: async () => {
				await kbFetch(ORG_STRUCTURE_API_LINKS.DELETE_ORG_STRUCTURE({id: orgId, restore: false}), {
					method: 'DELETE'
				});
			},
			restore: async () => {
				await kbFetch(ORG_STRUCTURE_API_LINKS.DELETE_ORG_STRUCTURE({id: orgId, restore: true}), {
					method: 'DELETE'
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
