import {Card, Divider, Stack, Title} from '@mantine/core';
import InterviewDetails from './interview-details';
import {IInterviewHistoryDoc} from '@jobs/_lib/models/hiring-process/interview.interface';
import {useTranslations} from 'next-intl';

import type {JSX} from 'react';

const InterviewDetailsList = ({
	interviewHistory,
	PrimaryActionComponent
}: {
	interviewHistory: IInterviewHistoryDoc[] | undefined;
	PrimaryActionComponent: JSX.Element;
}): React.ReactNode => {
	const t = useTranslations('hiring_process');

	return (
		<>
			{interviewHistory?.map((interview, index) => {
				return (
					<Card key={index} p="lg">
						<Title fz="md" mb="md">
							{t('interviewers_details')}
						</Title>
						<InterviewDetails interview={interview} />
						{index == interviewHistory?.length - 1 && (
							<Stack mt="md">
								<Divider mx="-lg" />
								{PrimaryActionComponent}
							</Stack>
						)}
					</Card>
				);
			})}
		</>
	);
};

export default InterviewDetailsList;
