import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IKbTableBodyRow, KbTruncatedText} from '@bloovo/web-core/ui';
import {formatDateTime} from '@bloovo/web-core/utils';
import {Text} from '@mantine/core';
import {EMAIL_LOG_STATUS} from '@system-admin/_lib/constants/constants';
import {IEmailLog, IGetEmailLogTableRowSchemaProps} from '@system-admin/_lib/models/email-log.interface';
import {EmailLogTemplateModalAction} from '@system-admin/_lib/components/email-log/email-log-template-modal-action';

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
			: '';
		const receiverName = user?.full_name ?? '';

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
