import {useRouter} from 'next/navigation';
import {ORG_STRUCTURE_SETTINGS_ROUTES} from '@settings/_lib/constants/routes.constants';
import {downloadFile, kbFetch} from '@bloovo/web-core/utils';
import {ORG_STRUCTURE_API_LINKS} from '@settings/_lib/constants/api';
import {IOrgStructure, IUseOrgStructureActions} from '@settings/_lib/models/org-structure/org-structure.interface';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {useTransition} from 'react';
import {getRouteWithLocale} from '@core-adapter/_lib/utils/general';

export const useOrgStructureHeaderButtonsActions = (): IUseOrgStructureActions => {
	const router = useRouter();
	const [isDownloadingOrganizationSettingsTemplate, startTransition] = useTransition();

	const onClickEdit = (org: IOrgStructure) => {
		router.push(ORG_STRUCTURE_SETTINGS_ROUTES.ORG_STRUCTURE_UPDATE.replace('[id]', org._id));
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
