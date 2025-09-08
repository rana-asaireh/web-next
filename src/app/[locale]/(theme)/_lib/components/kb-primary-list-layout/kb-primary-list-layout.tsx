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

/**
 * KbPrimaryListLayout - A reusable layout component for base list pages
 *
 * This component provides a standardized layout structure that includes:
 * - A header with filtering capabilities
 * - Main content area for list items
 * - Pagination controls
 * - Error and empty state handling
 *
 * @param headerRightChildren - Custom components to render in the header's right section
 * @param children - Main content to be displayed (usually a list of items)
 * @param filterSchemaProps - Configuration for the filter functionality in the header
 * @param error - Error object containing error messages to display
 * @param page - Current page number for pagination
 * @param pages - Total number of pages available
 * @param isLoading - Loading state indicator
 * @param docsLength - Number of documents/items in the current result set
 *
 * example usage:
 * ```tsx
 * <KbPrimaryListLayout
 *  headerRightChildren={<AddButton />}
 * filterSchemaProps={filterConfig}
 * error={error}
 * page={page}
 * pages={pages}
 * isLoading={loading}
 * docsLength={docs.length}
 * >
 *  <ItemList items={items} />
 * </KbPrimaryListLayout>
 * ```
 */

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
