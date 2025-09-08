'use client';

import React from 'react';
import {useSearchParams} from 'next/navigation';
import {useTranslations} from 'next-intl';
import {Box, Flex, Text, Stack} from '@mantine/core';
import {IKbPrimaryListLayoutProps} from './models/kb-primary-list-layout.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {convertSearchParamsToQueryString} from '@bloovo/web-core/utils';
import {KbBlockquoteMessage, KbNoResult} from '@bloovo/web-core/ui';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {
	HEADER_HEIGHT,
	MAIN_CONTENT_PADDING
} from '@theme/_lib/constants/theme.constant';
import KbPrimaryListLayoutHeader from './kb-primary-list-layout-header';

const KbPrimaryListLayout = ({
	headerRightChildren,
	children,
	filterSchemaProps,
	error,
	page,
	pages,
	isLoading,
	docsLength
}: IKbPrimaryListLayoutProps): React.ReactNode => {
	const t = useTranslations('core');
	const searchParams = useSearchParams();
	const searchParamsUrl = Object.fromEntries(searchParams?.entries());
	const queryString = convertSearchParamsToQueryString({
		searchParams: searchParamsUrl
	});

	return (
		<Stack
			mih={`calc(100vh - (${HEADER_HEIGHT}px + (2 *  ${MAIN_CONTENT_PADDING}px) ))`}
		>
			<KbPrimaryListLayoutHeader
				headerRightChildren={headerRightChildren}
				filterSchemaProps={filterSchemaProps}
				searchParamsUrl={searchParamsUrl}
			/>

			{children}

			{!isLoading && !docsLength && (
				<Box h="70vh">
					<KbNoResult label={t('no_result_found')} />
				</Box>
			)}
			{!!pages && !!page && (
				<Flex justify="flex-end" mt="auto">
					<KbPagination
						page={page}
						pages={pages}
						queryString={queryString}
					/>
				</Flex>
			)}
			{error?.message && (
				<KbBlockquoteMessage>
					<Text c={LAYOUT_COLORS.DANGER_COLOR}>{error?.message}</Text>
				</KbBlockquoteMessage>
			)}
		</Stack>
	);
};

export default KbPrimaryListLayout;
