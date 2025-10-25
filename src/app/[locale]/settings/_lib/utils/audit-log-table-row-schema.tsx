import {IconEye} from '@tabler/icons-react';
import {ITranslateFunction} from '@bloovo/web-core/models';
import {
	IKbTableBodyRow,
	KbCardActionButton,
	KbTruncatedText
} from '@bloovo/web-core/ui';
import {IAuditLogTableRowProcessedData} from '@settings/_lib/models/audit-log.interface';

export const getAuditLogTableRowSchema = ({
	processedData,
	t
}: {
	processedData: IAuditLogTableRowProcessedData[];
	t: ITranslateFunction;
}): IKbTableBodyRow =>
	processedData?.map(
		({auditLog, formattedDate, moduleName, handleViewChanges}) => {
			const {user, ip, operation} = auditLog;
			const {type, full_name, email} = user ?? {};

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
								miw: 150
							}}
						>
							{formattedDate}
						</KbTruncatedText>
					)
				},
				{
					key: 'user_type',
					value: (
						<KbTruncatedText
							tooltipText={type || ''}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 150
							}}
						>
							{type || ''}
						</KbTruncatedText>
					)
				},
				{
					key: 'user_name',
					value: (
						<KbTruncatedText
							tooltipText={full_name || ''}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 150
							}}
						>
							{full_name || ''}
						</KbTruncatedText>
					)
				},
				{
					key: 'email',
					value: (
						<KbTruncatedText
							tooltipText={email || ''}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 150
							}}
						>
							{email || ''}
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
								miw: 150
							}}
						>
							{ip || ''}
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
								miw: 150
							}}
						>
							{t(operation)}
						</KbTruncatedText>
					)
				},
				{
					key: 'module',
					value: (
						<KbTruncatedText
							tooltipText={moduleName}
							textSchema={{
								size: '16px',
								c: 'misc.4',
								maw: 150,
								miw: 150
							}}
						>
							{moduleName}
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
		}
	) || [];
