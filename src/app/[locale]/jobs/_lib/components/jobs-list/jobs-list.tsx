'use client';

import JobCardContainer from '@jobs/_lib/components/job-card/job-card-container';
import {Flex, Stack} from '@mantine/core';
import {JOBS_API_LINKS} from '@jobs/_lib/constants/apis';
import {convertSearchParamsToQueryString} from '@/core/utils/general';
import {IJobsList} from '@jobs/_lib/models/jobs-list';
import JbPagination from '@/core/ui/components/jb-pagination/jb-pagination';
import JbNoResultWrapper from '@/core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import useJbFetch from '@/core/hooks/use-jb-fetch';

const JobsList = ({
	searchParams
}: {
	searchParams: Record<string, string | string[]>;
}): React.ReactNode => {
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data} = useJbFetch<IJobsList>({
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
						<JbPagination
							page={data?.page}
							pages={data?.pages}
							queryString={queryString}
						/>
					</Flex>
				</>
			) : (
				<JbNoResultWrapper />
			)}
		</Stack>
	);
};

export default JobsList;
