import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbButton, InputSchema} from '@bloovo/web-core/ui';
import {
	IconPlus,
	IconFileExcel,
	IconDownload,
	IconFileDownload
} from '@tabler/icons-react';
import {getDefaultOptions} from '@theme/_lib/components/dropdown-status-search/utils/dropdown-status-search';
import {ICategory} from '@jobs/_lib/models/stages.interface';
import {INPUT_TYPE} from '@bloovo/web-core/constants';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {SWRConfig} from '@core-adapter/_lib/utils/swr';
import {USERS_APIS} from '@users/_lib/constants/apis';
import React from 'react';

export const getImportUsersButtonSchema = ({
	t,
	fullWidth = false
}: {
	t: ITranslateFunction;
	fullWidth?: boolean;
}): IKbButton => {
	return {
		label: t('button_import_users'),
		fullWidth,
		rightSection: <IconFileDownload size={20} stroke={2} />,
		size: 'lg',
		variant: 'outline'
	};
};

export const getDownloadTemplateButtonSchema = ({
	t,
	fullWidth = false
}: {
	t: ITranslateFunction;
	fullWidth?: boolean;
}): IKbButton => {
	return {
		label: t('button_download_template'),
		fullWidth,
		rightSection: <IconDownload size={20} stroke={2} />,
		size: 'lg'
	};
};

export const getExportToExcelButtonSchema = ({
	t,
	fullWidth = false
}: {
	t: ITranslateFunction;
	fullWidth?: boolean;
}): IKbButton => {
	return {
		label: t('button_export_to_excel'),
		fullWidth,
		leftSection: <IconFileExcel size={20} stroke={2} />,
		size: 'lg',
		variant: 'outline'
	};
};

export const getAddNewUsersListButtonSchema = ({
	t,
	fullWidth = false
}: {
	t: ITranslateFunction;
	fullWidth?: boolean;
}): IKbButton => {
	return {
		label: t('button_create_new'),
		fullWidth,
		leftSection: <IconPlus size={20} stroke={2} />,
		size: 'lg'
	};
};

export const getUsersListFilterSettingsSchema = ({
	t,
	locale
}: {
	t: ITranslateFunction;
	locale: string;
}): InputSchema[] => {
	return [
		{
			name: 'role',
			inputType: INPUT_TYPE.DROPDOWN,
			filterConfig: {
				accordianLabel: 'accordion_role'
			},
			SWRConfig,
			dropdownConfig: {
				api: USERS_APIS.GET_USERS_ROLES
			},
			options: ({data}) => {
				return (data as ICategory[]).map(({_id, ...category}) => ({
					id: _id,
					value: _id,
					label: getFieldTranslation({field: category, locale})
				}));
			}
		},
		{
			name: 'org_structures',
			inputType: INPUT_TYPE.DROPDOWN,
			filterConfig: {
				accordianLabel: 'accordion_organization_structure'
			},
			SWRConfig,
			dropdownConfig: {
				api: USERS_APIS.GET_ORG_STRUCTURES
			},
			multiselect: true,
			options: ({data}) => {
				return (data as ICategory[]).map(({_id, ...category}) => ({
					id: _id,
					value: _id,
					label: getFieldTranslation({field: category, locale})
				}));
			}
		},
		{
			name: 'status',
			inputType: INPUT_TYPE.DROPDOWN,
			filterConfig: {
				accordianLabel: 'accordion_status'
			},
			SWRConfig,
			options: () => getDefaultOptions({t})
		}
	];
};
