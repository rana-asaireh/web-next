'use client';

import {use} from 'react';
import {Flex, Stack, Title} from '@mantine/core';
import {convertSearchParamsToQueryString} from '@core/utils/general';
import React from 'react';
import EmployersTopBar from '@users/_lib/components/employer/employers-top-bar/employers-top-bar';
import JbStatisticCards from '@core/ui/components/jb-statistic-cards/jb-statistic-cards';
import JbPagination from '@core/ui/components/jb-pagination/jb-pagination';
import EmployersListLoading from './loading';
import JbNoResultWrapper from '@core/ui/components/jb-no-result-found/jb-no-result-wrapper';
import useJbFetch from '@hooks/use-jb-fetch';
import {useTranslations} from 'next-intl';
import {generateEmployersStatisticData} from '@users/_lib/utils/employee-statistic-data';
import {IEmployersList} from '@users/_lib/models/employers.interface';
import {IEmployersStaticData} from '@users/_lib/models/employers.interface';
import {EMPLOYERS_API_LINKS} from '@users/_lib/constants/apis';
import EmployersWrapper from '@users/_lib/components/employer/employers-wrapper/employers-wrapper';

const EmployersList = (props: {
	searchParams: Promise<Record<string, string | string[]>>;
}): React.ReactNode => {
	const searchParams = use(props.searchParams);
	const t = useTranslations('employer');
	const queryString = convertSearchParamsToQueryString({searchParams});
	const {data, isLoading} = useJbFetch<IEmployersList>({
		url: `${EMPLOYERS_API_LINKS.EMPLOYERS_LIST}${queryString}`
	});
	const {page, pages, docs} = (data as IEmployersList) || {};
	const dataLength = docs?.length;
	const {data: employeesStatisticData, isLoading: isEmployeeDataLoading} =
		useJbFetch<IEmployersStaticData>({
			url: EMPLOYERS_API_LINKS.EMPLOYERS_BREAKDOWN
		});
	const statisticData = generateEmployersStatisticData({
		statisticData: employeesStatisticData
	});

	return (
		<>
			<Title order={3} mb="md" ms="sm">
				{t('employers')}
			</Title>
			<Stack h="100%">
				<JbStatisticCards
					statisticData={statisticData}
					isLoading={isEmployeeDataLoading}
				/>
				<EmployersTopBar searchParams={searchParams} />
				{!!dataLength && !isLoading && (
					<EmployersWrapper
						employers={docs}
						queryString={queryString}
					/>
				)}
				{!!pages && (
					<Flex justify="flex-end" mt="lg">
						<JbPagination
							page={page}
							pages={pages}
							queryString={queryString}
						/>
					</Flex>
				)}

				{isLoading && <EmployersListLoading />}
				{!dataLength && !isLoading && <JbNoResultWrapper />}
			</Stack>
		</>
	);
};

export default EmployersList;
