'use client';

import {Flex, Box, Tooltip, ActionIcon, Group, Text} from '@mantine/core';
import {IconArrowUp, IconArrowDown, IconSearch} from '@tabler/icons-react';
import {FormProvider} from 'react-hook-form';
import {KbButton, KbInputsRenderer, KbSegmentedControl} from '@bloovo/web-core/ui';
import {useTranslations} from 'next-intl';
import AnalyticsModalExport from './analytics-modal-export';
import {IAnalyticsModalToolbarProps, SortOrder} from '@dashboard/_lib/models/dashboard-analytics-modal.interface';
import {useAnalyticsModalToolbar} from '@dashboard/_lib/hooks/dashboard-analytics-modal/use-analytics-modal-toolbar';

const AnalyticsModalToolbar = ({
	schema,
	params,
	sortOrder,
	filterValues,
	resolvedFilters,
	exportUrl,
	onApplyFilters,
	onSortChange,
	onReset
}: IAnalyticsModalToolbarProps): React.ReactNode => {
	const t = useTranslations('dashboard');

	const {
		methods,
		searchInputSchema,
		filterSchema,
		handleSearchTextChange,
		handleSearchSubmit,
		handleFilterInputChange,
		handleToolbarReset
	} = useAnalyticsModalToolbar({schema, params, resolvedFilters, filterValues, onApplyFilters, onReset});

	return (
		<FormProvider {...methods}>
			<Flex gap="sm" align="center" wrap="wrap">
				{searchInputSchema && (
					<Box miw="20%" flex={1}>
						<KbInputsRenderer inputSchema={searchInputSchema} onInputChange={handleSearchTextChange} />
					</Box>
				)}

				{filterSchema.map((filterSchemaItem) => (
					<Box flex={1} miw="fit-content" key={filterSchemaItem.name}>
						<KbInputsRenderer inputSchema={filterSchemaItem} onInputChange={handleFilterInputChange} />
					</Box>
				))}

				<Tooltip label={t('search')}>
					<ActionIcon size="lg" variant="filled" onClick={handleSearchSubmit}>
						<IconSearch size={18} color="#fff" />
					</ActionIcon>
				</Tooltip>

				<KbButton
					schema={{label: t('reset'), variant: 'light', fullWidth: false, size: 'lg'}}
					onClick={handleToolbarReset}
				/>

				<Box style={{flexGrow: 1}} />

				{schema?.sort && (
					<Box w={220}>
						<KbSegmentedControl
							schema={{
								name: 'sort_order',
								options: [
									{
										value: 'asc',
										label: (
											<Group h="32px" gap="xs" justify="center" wrap="nowrap">
												<IconArrowUp size={16} />
												<Text size="sm" fw={500}>
													{t('asc')}
												</Text>
											</Group>
										)
									},
									{
										value: 'desc',
										label: (
											<Group h="32px" gap="xs" justify="center" wrap="nowrap">
												<IconArrowDown size={14} />
												<Text size="sm" fw={500}>
													{t('desc')}
												</Text>
											</Group>
										)
									}
								]
							}}
							value={sortOrder}
							onChange={(val) => {
								const valToSet = typeof val === 'function' ? val({value: sortOrder}) : val;
								onSortChange(valToSet.value as SortOrder);
							}}
						/>
					</Box>
				)}

				<AnalyticsModalExport exportUrl={exportUrl} />
			</Flex>
		</FormProvider>
	);
};

export default AnalyticsModalToolbar;
