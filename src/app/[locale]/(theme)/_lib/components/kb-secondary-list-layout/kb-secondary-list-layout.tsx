'use client';

import React from 'react';
import {Box, Flex, Text, Stack} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {KbBlockquoteMessage} from '@bloovo/web-core/ui';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {MAIN_CONTENT_PADDING} from '@theme/_lib/constants/theme.constant';
import {KbNoResultWrapper} from '@core-adapter/_lib/components/kb-no-result-wrapper/kb-no-result-wrapper';
import {IKbSecondaryListLayoutProps} from './models/kb-secondary-list-layout.interface';

/**
 * KbSecondaryListLayout - A reusable layout component for secondary list pages
 *
 * This component provides a standardized layout structure that includes:
 * - Main content area for list items (with loading support)
 * - Pagination controls (shown if pages and page are provided)
 * - Error and empty state handling
 *
 * @param children - Main content to be displayed (usually a list of items)
 * @param error - Error object containing error messages to display
 * @param page - Current page number for pagination
 * @param pages - Total number of pages available
 * @param isLoading - Loading state indicator for the content area
 * @param totalDocs - Number of documents/items in the current result set
 * @param contentLoading - Custom loading component for the content area (displayed when isLoading is true)
 * @param customPageKey - Custom query parameter key for pagination (default is 'page')
 * @param queryString - Query string to be passed to pagination component
 *
 * Example usage:
 * ```tsx
 * <KbSecondaryListLayout
 *   error={error}
 *   page={page}
 *   pages={pages}
 *   isLoading={loading}
 *   totalDocs={docs.length}
 *   contentLoading={<LoadingSkeleton />}
 *   queryString={queryString}
 * >
 *   <ItemList items={items} />
 * </KbSecondaryListLayout>
 * ```
 */

const KbSecondaryListLayout = ({
	children,
	error,
	page,
	pages,
	isLoading,
	totalDocs,
	contentLoading,
	customPageKey = 'page',
	queryString
}: IKbSecondaryListLayoutProps): React.ReactNode => {
	return (
		<Stack mih={`calc(100vh - (2 *  ${MAIN_CONTENT_PADDING}px) ))`}>
			{isLoading ? contentLoading : children}

			{!isLoading && !totalDocs && (
				<Box h="70vh">
					<KbNoResultWrapper />
				</Box>
			)}
			{!!pages && !!page && (
				<Flex justify="flex-end" mt="auto" pt="md">
					<KbPagination page={page} pages={pages} queryString={queryString} customPageKey={customPageKey} />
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

export default KbSecondaryListLayout;
