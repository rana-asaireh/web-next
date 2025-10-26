import {IconEye} from '@tabler/icons-react';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	IKbTableBodyRow,
	KbCardActionButton,
	KbTruncatedText
} from '@bloovo/web-core/ui';
import {formatDateTime} from '@bloovo/web-core/utils';
import {IAuditLogTableRowProcessedData} from '@settings/_lib/models/audit-log.interface';

export const getSecurityAuditLogTableRowSchema = ({
	processedData,
	t,
	locale
}: {
	processedData: IAuditLogTableRowProcessedData[];
	t: ITranslateFunction;
	locale: string;
}): IKbTableBodyRow =>
	processedData?.map(({auditLog, formattedDate, handleViewChanges}) => {
		const {user, ip, operation, summary} = auditLog;
		const {
			email,
			login_count,
			last_login_date,
			multi_factor_authentication_enabled
		} = user ?? {};

		const lastLoginFormatted = last_login_date
			? (formatDateTime({
				locale: locale.toUpperCase() as 'EN' | 'AR',
				date: new Date(last_login_date)
			}) as string)
			: '';

		const mfaText = multi_factor_authentication_enabled
			? t('enabled')
			: t('disabled');

		return [
			{
				key: 'date_time',
				value: (
					<KbTruncatedText
						tooltipText={formattedDate}
						textSchema={{
							size: '16px',
							c: 'misc.4',
							maw: 150,
							miw: 120
						}}
					>
						{formattedDate}
					</KbTruncatedText>
				)
			},
			{
				key: 'user_email',
				value: (
					<KbTruncatedText
						tooltipText={email || ''}
						textSchema={{
							size: '16px',
							c: 'misc.4',
							maw: 150,
							miw: 120
						}}
					>
						{email || ''}
					</KbTruncatedText>
				)
			},
			{
				key: 'action_type',
				value: (
					<KbTruncatedText
						tooltipText={t(operation)}
						textSchema={{
							size: '16px',
							c: 'misc.4',
							maw: 150,
							miw: 120
						}}
					>
						{t(operation)}
					</KbTruncatedText>
				)
			},
			{
				key: 'ip_address',
				value: (
					<KbTruncatedText
						tooltipText={ip || ''}
						textSchema={{
							size: '16px',
							c: 'misc.4',
							maw: 150,
							miw: 120
						}}
					>
						{ip || ''}
					</KbTruncatedText>
				)
			},
			{
				key: 'login_count',
				value: (
					<KbTruncatedText
						tooltipText={`${login_count ?? ''}`}
						textSchema={{
							size: '16px',
							c: 'misc.4',
							maw: 150,
							miw: 120
						}}
					>
						{login_count ?? ''}
					</KbTruncatedText>
				)
			},
			{
				key: 'last_login_date',
				value: (
					<KbTruncatedText
						tooltipText={lastLoginFormatted}
						textSchema={{
							size: '16px',
							c: 'misc.4',
							maw: 150,
							miw: 120
						}}
					>
						{lastLoginFormatted}
					</KbTruncatedText>
				)
			},
			{
				key: 'mfa_status',
				value: (
					<KbTruncatedText
						tooltipText={mfaText}
						textSchema={{
							size: '16px',
							c: 'misc.4',
							maw: 150,
							miw: 120
						}}
					>
						{mfaText}
					</KbTruncatedText>
				)
			},
			{
				key: 'changes_summary',
				value: (
					<KbTruncatedText
						tooltipText={t(`${summary}`) || ''}
						textSchema={{
							size: '16px',
							c: 'misc.4',
							maw: 150,
							miw: 120
						}}
					>
						{t(`${summary}`) || ''}
					</KbTruncatedText>
				)
			},
			{
				key: 'changes',
				value: (
					<KbCardActionButton
						icon={IconEye}
						color="primary"
						onClick={handleViewChanges}
					/>
				)
			}
		];
	}) || [];
