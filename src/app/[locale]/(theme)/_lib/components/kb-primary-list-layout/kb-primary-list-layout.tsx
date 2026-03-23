'use client';

import React from 'react';
import {useSearchParams} from 'next/navigation';
import {Box, Flex, Text, Stack} from '@mantine/core';
import {IKbPrimaryListLayoutProps} from './models/kb-primary-list-layout.interface';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {convertSearchParamsToQueryString, isNullable} from '@bloovo/web-core/utils';
import {KbBlockquoteMessage, KbListSecondaryCardLoading} from '@bloovo/web-core/ui';
import {KbPagination} from '@core-adapter/_lib/components/kb-pagination/kb-pagination';
import {HEADER_HEIGHT, MAIN_CONTENT_PADDING} from '@theme/_lib/constants/theme.constant';
import KbPrimaryListLayoutHeader from './kb-primary-list-layout-header';
import {KbNoResultWrapper} from '@core-adapter/_lib/components/kb-no-result-wrapper/kb-no-result-wrapper';
import {KbNoRecordFound} from '@core-adapter/_lib/components/kb-no-result-wrapper/kb-no-record-found';
import KbPrimaryListPageLoading from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-loading';

/**
 * KbPrimaryListLayout - A reusable layout component for base list pages
 *
 * This component provides a standardized layout structure that includes:
 * - A header with filtering capabilities
 * - Main content area for list items
 * - Pagination controls
 * - Error and empty state handling
 *
 * @param headerSecondaryChildren - Custom components to render in the header's right section
 * @param children - Main content to be displayed (usually a list of items)
 * @param filterSchemaProps - Configuration for the filter functionality in the header
 * @param error - Error object containing error messages to display
 * @param page - Current page number for pagination
 * @param pages - Total number of pages available
 * @param isLoading - Loading state indicator
 * @param additionalParams - Static parameters as record of string or string array to be added to query URL
 * @param totalDocs - Number of documents/items in the current result set
 * @param contentLoading - Custom loading component for the content area
 * @param numberOfCards - Number of loading cards to display during loading state
 * @param numberOfRightActions - Number of right-side header actions
 * @param span - Grid span configuration for loading cards (e.g. {sm: 12, lg: 6})
 * @param searchResetConfig- Configuration for resetting search parameters
 * @param searchCustomConfigs - Custom configurations for search functionality
 * @param customPageKey - Custom query parameter key for pagination (default is 'page')
 * @param numberOfLoadingActions - Number of loading actions in card to display during loading state
 *
 *
 * example usage:
 * ```tsx
 * <KbPrimaryListLayout
 *  headerSecondaryChildren={<AddButton />}
 *  filterSchemaProps={filterConfig}
 *  error={error}
 *  page={page}
 *  pages={pages}
 *  isLoading={loading}
 *  totalDocs={docs.length}
 *  searchCustomConfigs={{ customSearchKey: 'query' }}
 *  additionalParams={{
 *		type: 'CourseApplication',
 *		is_graduate: 'true'
 *  }}
 * >
 *  <ItemList items={items} />
 * </KbPrimaryListLayout>
 * ```
 */

const KbPrimaryListLayout = ({
	headerSecondaryChildren,
	subHeaderChildren,
	children,
	filterSchemaProps,
	error,
	page,
	pages,
	isLoading,
	totalDocs,
	contentLoading,
	numberOfCards = 10,
	numberOfRightActions = 1,
	span = {sm: 12, lg: 6},
	searchResetConfig,
	searchCustomConfigs,
	customPageKey = 'page',
	numberOfLoadingActions,
	updateOnSubmit,
	additionalParams
}: IKbPrimaryListLayoutProps): React.ReactNode => {
	const searchParams = useSearchParams();

	const searchParamsUrl: Record<string, string[]> = {};

	if (searchParams) {
		for (const [key, value] of searchParams.entries()) {
			if (searchParamsUrl[key]) {
				searchParamsUrl[key].push(value);
			} else {
				searchParamsUrl[key] = [value];
			}
		}
	}
	// Merge static additionalParams into searchParamsUrl while ensuring unique parameter values
	if (additionalParams) {
		Object.entries(additionalParams).forEach(([key, value]) => {
			const arrayValue = Array.isArray(value) ? value : [value];
			searchParamsUrl[key] = [...new Set([...(searchParamsUrl[key] || []), ...arrayValue])];
		});
	}

	const queryString = convertSearchParamsToQueryString({
		searchParams: searchParamsUrl
	});

	const contentLoadingComponent = contentLoading || (
		<KbListSecondaryCardLoading
			span={span}
			numberOfCards={numberOfCards}
			numberOfActions={numberOfLoadingActions}
		/>
	);

	// Determine if a search is being performed based on the presence of search parameters
	const isSearching = !!searchParams.get(searchCustomConfigs?.customSearchKey || 'term');
	// Show full page loading only on first render
	if (isLoading && isNullable({value: totalDocs})) {
		return (
			<KbPrimaryListPageLoading
				numberOfCards={numberOfCards}
				numberOfRightActions={numberOfRightActions}
				contentLoading={contentLoading}
				cardSpan={span}
				numberOfActions={numberOfLoadingActions}
			/>
		);
	}

	return (
		<Stack mih={`calc(100vh - (${HEADER_HEIGHT}px + (2 *  ${MAIN_CONTENT_PADDING}px) ))`} gap="sm">
			<KbPrimaryListLayoutHeader
				headerSecondaryChildren={headerSecondaryChildren}
				filterSchemaProps={filterSchemaProps}
				searchParamsUrl={searchParamsUrl}
				searchResetConfig={searchResetConfig}
				searchCustomConfigs={searchCustomConfigs}
				subHeaderChildren={subHeaderChildren}
				updateOnSubmit={updateOnSubmit}
			/>
			{isLoading ? contentLoadingComponent : children}

			{!isLoading && !totalDocs && (
				<Box h="70vh">{isSearching ? <KbNoRecordFound /> : <KbNoResultWrapper />}</Box>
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

export default KbPrimaryListLayout;
