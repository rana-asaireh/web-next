'use client';

import JobCardContainer from '@jobs/_lib/components/job-card/job-card-container';
import {Flex, Stack} from '@mantine/core';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {IJobsList} from '@jobs/_lib/models/jobs-list';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {KbNoResultWrapper} from '@bloovo/web-core/ui';

const JobsList = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data} = useKbFetch<IJobsList>({
		url: `${JOBS_API_LINKS.JOBS_LIST}${queryString}`
	});

	return (
		<Stack gap="sm">
			{data?.docs?.length ? (
				<>
					{data?.docs?.map(({_id}, index: number) => {
						return (
							<JobCardContainer
								queryString={queryString}
								index={index}
								key={_id}
								id={_id}
							/>
						);
					})}
					<Flex justify="flex-end" mt="lg">
						<KbPagination
							page={data?.page}
							pages={data?.pages}
							queryString={queryString}
						/>
					</Flex>
				</>
			) : (
				<KbNoResultWrapper />
			)}
		</Stack>
	);
};

export default JobsList;
