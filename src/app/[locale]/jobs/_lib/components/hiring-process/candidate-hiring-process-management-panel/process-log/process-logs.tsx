import {Box, Card, Divider, Stack} from '@mantine/core';
import {IProcessLog} from './models/process-logs.interface';
import ProcessLogItem from './process-log-item-details';
import {useProcessLogs} from './hooks/use-process-logs';
import JbNoResultWrapper from '@/core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import ProcessLogsLoading from './process-logs-loading';

const ProcessLogs = ({
	applicationId,
	fullName,
	jobTitle
}: {
	applicationId: string;
	fullName: string;
	jobTitle?: string;
}): React.ReactNode => {
	const {processLogs, loadingProcessLog} = useProcessLogs({applicationId});

	return (
		<Card shadow="sm" radius="sm">
			{loadingProcessLog && <ProcessLogsLoading />}
			{!loadingProcessLog && !!processLogs?.length && (
				<Stack gap="md">
					{processLogs?.map((processLog: IProcessLog, index) => (
						<Stack key={index}>
							<Box key={index}>
								{processLog?.logs?.map((log, index) => (
									<Box
										key={`${log?.log?.action}-${index}`}
										py="sm"
									>
										<ProcessLogItem
											key={log?.log?.action}
											log={log.log}
											stage={processLog?.stage}
											createdAt={log?.createdAt}
											fullName={fullName}
											createdBy={log?.createdBy}
											jobTitle={jobTitle}
										/>
									</Box>
								))}
							</Box>
							{index != processLogs?.length - 1 && <Divider />}
						</Stack>
					))}
				</Stack>
			)}
			{!processLogs?.length && !loadingProcessLog && (
				<JbNoResultWrapper />
			)}
		</Card>
	);
};

export default ProcessLogs;
