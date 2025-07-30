'use client';

import {Flex, Stack, Title} from '@mantine/core';
import React from 'react';
import EmployersTopBar from '@users/_lib/components/employer/employers-top-bar/employers-top-bar';
import EmployersListLoading from './loading';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {useTranslations} from 'next-intl';
import {generateEmployersStatisticData} from '@users/_lib/utils/employee-statistic-data';
import {IEmployersList} from '@users/_lib/models/employers.interface';
import {IEmployersStaticData} from '@users/_lib/models/employers.interface';
import {EMPLOYERS_APIS} from '@users/_lib/constants/apis';
import EmployersWrapper from '@users/_lib/components/employer/employers-wrapper/employers-wrapper';
import {KbStatisticCards, KbNoResultWrapper} from '@bloovo/web-core/ui';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {useSearchParams} from 'next/navigation';

const EmployersList = (): React.ReactNode => {
	const t = useTranslations('employer');
	const searchParams = useSearchParams();
	const searchParamsEntities = Object.fromEntries(searchParams?.entries());
	const queryString = convertSearchParamsToQueryString({
		searchParams: searchParamsEntities
	});
	const {data, isLoading} = useKbFetch<IEmployersList>({
		url: `${EMPLOYERS_APIS.EMPLOYERS_LIST}${queryString}`
	});
	const {page, pages, docs} = (data as IEmployersList) || {};
	const dataLength = docs?.length;
	const {data: employeesStatisticData, isLoading: isEmployeeDataLoading} =
		useKbFetch<IEmployersStaticData>({
			url: EMPLOYERS_APIS.EMPLOYERS_BREAKDOWN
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
				<KbStatisticCards
					statisticData={statisticData}
					isLoading={isEmployeeDataLoading}
				/>
				<EmployersTopBar searchParams={searchParamsEntities} />
				{!!dataLength && !isLoading && (
					<EmployersWrapper
						employers={docs}
						queryString={queryString}
					/>
				)}
				{!!pages && (
					<Flex justify="flex-end" mt="lg">
						<KbPagination
							page={page}
							pages={pages}
							queryString={queryString}
						/>
					</Flex>
				)}

				{isLoading && <EmployersListLoading />}
				{!dataLength && !isLoading && <KbNoResultWrapper />}
			</Stack>
		</>
	);
};

export default EmployersList;
