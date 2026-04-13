import {INPUT_TYPE, PRIMARY_FILTER_ACTIONS} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IKbTableHead, IKbButton} from '@bloovo/web-core/ui';
import {EMAIL_LOG_STATUS} from '@system-admin/_lib/constants/constants';
import {IconFileExcel} from '@tabler/icons-react';

export const getEmailLogFilterSchema = ({t}: {t: ITranslateFunction}): InputSchema[] => {
	return [
		{
			name: 'subject',
			filterConfig: {
				accordianLabel: 'subject',
				isFilterInput: true
			},
			inputType: INPUT_TYPE.TEXT,
			placeholder: t('subject'),
			isDebounced: true
		},
		{
			name: 'date_from',
			filterConfig: {
				accordianLabel: 'date_from',
				isFilterInput: true,
				actions: [
					{
						name: PRIMARY_FILTER_ACTIONS.SET_MAX_DATE,
						params: {affectingField: 'date_to'}
					}
				]
			},
			inputType: INPUT_TYPE.DATE_PICKER,
			isFilterInput: true,
			outputDateFormatPattern: 'YYYY-MM-DD',
			placeholder: t('select'),
			maxDate: new Date()
		},
		{
			name: 'date_to',
			filterConfig: {
				accordianLabel: 'date_to',
				isFilterInput: true,
				actions: [
					{
						name: PRIMARY_FILTER_ACTIONS.SET_MIN_DATE,
						params: {affectingField: 'date_from'}
					}
				]
			},
			inputType: INPUT_TYPE.DATE_PICKER,
			isFilterInput: true,
			outputDateFormatPattern: 'YYYY-MM-DD',
			placeholder: t('select'),
			maxDate: new Date()
		},
		{
			name: 'email_status',
			filterConfig: {
				accordianLabel: 'status',
				isFilterInput: true
			},
			inputType: INPUT_TYPE.CHECKBOX,
			isFilterInput: true,
			size: 'sm',
			radius: 'sm',
			multiple: true,
			options: Object.values(EMAIL_LOG_STATUS).map((status) => ({
				id: status,
				label: t(status),
				value: status
			}))
		}
	];
};

export const getEmailLogTableHeaderSchema = ({t}: {t: ITranslateFunction}): IKbTableHead => {
	return [
		{key: 'subject', value: t('subject')},
		{key: 'receiver_name', value: t('receiver_name')},
		{key: 'email', value: t('email')},
		{key: 'status', value: t('status')},
		{key: 'sent_at', value: t('sent_at')},
		{key: 'actions', value: t('actions')}
	];
};

export const getEmailLogExportToExcelButtonSchema = ({t}: {t: ITranslateFunction}): IKbButton => {
	return {
		label: t('export_to_excel'),
		leftSection: <IconFileExcel size={20} stroke={2} />,
		size: 'lg',
		variant: 'outline'
	};
};
