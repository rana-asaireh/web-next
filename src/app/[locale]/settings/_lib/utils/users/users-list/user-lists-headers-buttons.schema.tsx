import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbButton} from '@bloovo/web-core/ui';
import {
	IconPlus,
	IconFileExcel,
	IconDownload,
	IconFileDownload
} from '@tabler/icons-react';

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
