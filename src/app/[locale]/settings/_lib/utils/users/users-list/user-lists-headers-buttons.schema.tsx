import {ITranslateFunction} from '@bloovo/web-core/models';
import {IKbButton} from '@bloovo/web-core/ui';
import {
	IconPlus,
	IconFileExcel,
	IconDownload,
	IconFileDownload
} from '@tabler/icons-react';

export const getImportUsersButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbButton => {
	return {
		label: t('button_import_users'),
		fullWidth: true,
		rightSection: <IconFileDownload size={20} stroke={2} />,
		size: 'lg',
		variant: 'outline'
	};
};
export const getDownloadTemplateButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbButton => {
	return {
		label: t('button_download_template'),
		fullWidth: true,
		rightSection: <IconDownload size={20} stroke={2} />,
		size: 'lg'
	};
};
export const getExportToExcelButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbButton => {
	return {
		label: t('button_export_to_excel'),
		fullWidth: true,
		leftSection: <IconFileExcel size={20} stroke={2} />,
		size: 'lg',
		variant: 'outline'
	};
};
export const getAddNewUsersListButtonSchema = ({
	t
}: {
	t: ITranslateFunction;
}): IKbButton => {
	return {
		label: t('button_create_new'),
		fullWidth: true,
		leftSection: <IconPlus size={20} stroke={2} />,
		size: 'lg'
	};
};
