'use client';

import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {IKbTableBodyRow, IKbTableHead, KbTableLoading} from '@bloovo/web-core/ui';
import {Stack} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {useSearchParams} from 'next/navigation';
import {getEmailLogFilterSchema, getEmailLogTableHeaderSchema} from '@system-admin/_lib/utils/email-log';
import {EMAIL_LOG_APIS} from '@system-admin/_lib/constants/apis';
import {KbTable} from '@core-adapter/_lib/components/kb-table/kb-table';
import {getEmailLogTableRowSchema} from '@system-admin/_lib/utils/email-log';
import {useEmailLogs} from '@system-admin/_lib/hooks/email-log/use-email-logs';
import {EmailLogHeaderButtons} from '@system-admin/_lib/components/email-log/email-log-header-buttons';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';

const EmailLogPage = (): React.ReactNode => {
	const t = useTranslations('email_log');
	const locale = useLocale();
	const queryKey = useSearchParams().toString();
	const {emailLogsData, isLoadingEmailLogs, emailLogsError} = useEmailLogs();
	const {page, totalPages, docs, totalDocs} = emailLogsData ?? {};
	const hasDocs = Boolean(docs?.length);
	const tableHead: IKbTableHead = getEmailLogTableHeaderSchema({t});
	const tableRows: IKbTableBodyRow = getEmailLogTableRowSchema({
		emailLogs: docs ?? [],
		t,
		locale
	});

	return (
		<Stack>
			<KbBackWithTitle title={t('title')} />
			<KbPrimaryListLayout
				key={queryKey}
				headerSecondaryChildren={<EmailLogHeaderButtons isExportEnabled={hasDocs && !isLoadingEmailLogs} />}
				isLoading={isLoadingEmailLogs}
				error={emailLogsError}
				page={page}
				pages={totalPages}
				totalDocs={totalDocs}
				contentLoading={<KbTableLoading />}
				numberOfRightActions={1}
				filterSchemaProps={{
					filterSchema: getEmailLogFilterSchema({
						t
					}),
					apiLink: EMAIL_LOG_APIS.GET_EMAIL_LOGS
				}}
				searchCustomConfigs={{
					customSearchKey: 'term'
				}}
				searchResetConfig={{
					keysToRevalidate: [EMAIL_LOG_APIS.GET_EMAIL_LOGS]
				}}
				updateOnSubmit={true}
			>
				<Stack>
					<KbTable tableHead={tableHead} tableRows={tableRows} isLoading={isLoadingEmailLogs} />
				</Stack>
			</KbPrimaryListLayout>
		</Stack>
	);
};

export default EmailLogPage;
