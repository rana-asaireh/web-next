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
		({auditLog, dateToShow, moduleName, handleViewChanges}) => {
			const {user, ip, operation} = auditLog;
			const {type, full_name, email} = user ?? {};

			return [
				{
					key: 'date_time',
					value: (
						<KbTruncatedText
							tooltipText={dateToShow}
							textSchema={{
								size: 'md',
								c: 'misc.4'
							}}
						>
							{dateToShow}
						</KbTruncatedText>
					)
				},
				{
					key: 'user_type',
					value: (
						<KbTruncatedText
							tooltipText={type || ''}
							textSchema={{
								size: 'md',
								c: 'misc.4'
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
								size: 'md',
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
								size: 'md',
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
								size: 'md',
								c: 'misc.4'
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
								size: 'md',
								c: 'misc.4'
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
								size: 'md',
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
