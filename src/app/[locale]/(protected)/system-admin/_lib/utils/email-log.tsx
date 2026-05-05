import {INPUT_TYPE, PRIMARY_FILTER_ACTIONS} from '@bloovo/web-core/constants';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {InputSchema, IKbTableHead, IKbButton} from '@bloovo/web-core/ui';
import {IconFileExcel} from '@tabler/icons-react';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IKbTableBodyRow, KbTruncatedText} from '@bloovo/web-core/ui';
import {formatDateTime} from '@bloovo/web-core/utils';
import {Text} from '@mantine/core';
import {EMAIL_LOG_STATUS} from '@system-admin/_lib/constants/constants';
import {IEmailLog, IGetEmailLogTableRowSchemaProps} from '@system-admin/_lib/models/email-log.interface';
import {EmailLogTemplateModalAction} from '@system-admin/_lib/components/email-log/email-log-template-modal-action';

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

export const getEmailLogStatusColor = ({status}: {status: string}): string => {
	const statusColors: {[key: string]: string} = {
		[EMAIL_LOG_STATUS.PENDING]: LAYOUT_COLORS.YELLOW_COLOR,
		[EMAIL_LOG_STATUS.DELIVERED]: LAYOUT_COLORS.SUCCESS_COLOR,
		[EMAIL_LOG_STATUS.FAILED]: LAYOUT_COLORS.DANGER_COLOR,
		[EMAIL_LOG_STATUS.CANCELLED]: LAYOUT_COLORS.DANGER_COLOR
	};

	return statusColors[status];
};

export const getEmailLogTableRowSchema = ({emailLogs, t, locale}: IGetEmailLogTableRowSchemaProps): IKbTableBodyRow =>
	emailLogs?.map((emailLog: IEmailLog) => {
		const {subject, email, status, user} = emailLog;
		const sentAtRaw = emailLog.sent_at;
		const dateToShow = sentAtRaw
			? formatDateTime({
					locale: locale.toUpperCase() as LanguagesAbbreviations,
					date: new Date(sentAtRaw)
				})
			: '-';
		const receiverName = user?.full_name || '-';

		return [
			{
				key: 'subject',
				value: (
					<KbTruncatedText
						tooltipText={subject}
						textSchema={{
							size: 'md',
							c: 'black',
							maw: 280
						}}
					>
						{subject}
					</KbTruncatedText>
				)
			},
			{
				key: 'receiver_name',
				value: (
					<KbTruncatedText
						tooltipText={receiverName}
						textSchema={{
							size: 'md',
							c: 'black',
							maw: 150
						}}
					>
						{receiverName}
					</KbTruncatedText>
				)
			},
			{
				key: 'email',
				value: (
					<KbTruncatedText
						tooltipText={email}
						textSchema={{
							size: 'md',
							c: 'black',
							maw: 200
						}}
					>
						{email}
					</KbTruncatedText>
				)
			},
			{
				key: 'status',
				value: (
					<Text size="md" c={getEmailLogStatusColor({status})} tt="capitalize">
						{t(status)}
					</Text>
				)
			},
			{
				key: 'sent_at',
				value: (
					<KbTruncatedText
						tooltipText={dateToShow}
						textSchema={{
							size: 'md',
							c: 'black'
						}}
					>
						{dateToShow}
					</KbTruncatedText>
				)
			},
			{
				key: 'actions',
				value: <EmailLogTemplateModalAction emailLog={emailLog} />
			}
		];
	});
