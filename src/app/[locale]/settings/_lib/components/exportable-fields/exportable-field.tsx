'use client';

import React, {memo, useMemo} from 'react';
import {KbInputsRenderer, KbTruncatedText} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {Card, Flex, Grid, GridCol, Group, Text} from '@mantine/core';
import {IExportableFieldProps} from '@settings/_lib/models/exportable-fields.interface';
import {getExportableFieldSchema} from '@settings/_lib/utils/exportable-fields';
import ExportableFieldActions from './exportable-field-actions';
import {useLocale, useTranslations} from 'next-intl';

/**
 * @description
 * Optimized ExportableField component:
 * - Fully memoized to prevent unnecessary re-renders
 * - Renders lightweight UI during dragging to keep DnD buttery smooth
 * - Avoids repeated computation of field schema and translation
 */
const ExportableField = ({
	field,
	withActions = false,
	dragHandle,
	includedCount,
	isDragging = false,
	setIncludedList
}: IExportableFieldProps): React.ReactNode => {
	const t = useTranslations('exportable_fields');
	const locale = useLocale();
	const {_id, name, is_exportable, extra, index} = field;

	// Memoize schema + translation (expensive)
	const exportableFieldSchema = useMemo(
		() => getExportableFieldSchema({fieldId: _id}),
		[_id]
	);

	const fieldName = useMemo(
		() => getFieldTranslation({field, locale}) || name,
		[field, locale, name]
	);

	return (
		<Card radius="sm" px="lg" mih="52px">
			<Grid align="center">
				<GridCol
					span={{xs: 6, sm: 12, lg: withActions ? 6 : 12}}
					py={withActions ? 0 : 'xs'}
				>
					<Flex wrap="nowrap" align="center">
						<Group gap="sm" wrap="nowrap">
							{/* ⛔ Skip rendering heavy inputs while dragging */}
							{!isDragging && (
								<KbInputsRenderer
									inputSchema={exportableFieldSchema}
								/>
							)}
							{is_exportable && <Text>{index}</Text>}
						</Group>

						{/* ⛔ Replace heavy tooltip text with plain text while dragging */}
						{!isDragging ? (
							<KbTruncatedText
								tooltipText={`${fieldName}${
									extra ? ` (${t('extra_field')})` : ''
								}`}
								textSchema={{
									px: is_exportable ? 'lg' : 'sm',
									maw: {sm: '300px'}
								}}
							>
								{fieldName}
								{extra && (
									<sup
										style={{
											color: 'var(--mantine-color-info-3)',
											fontSize: '10px'
										}}
									>
										* {t('extra_field')}
									</sup>
								)}
							</KbTruncatedText>
						) : (
							<Text
								size="sm"
								c="dimmed"
								style={{paddingLeft: '8px', userSelect: 'none'}}
							>
								{fieldName}
							</Text>
						)}
					</Flex>
				</GridCol>

				{/* ⛔ Skip buttons/actions while dragging */}
				{withActions && !isDragging && (
					<GridCol span={{xs: 6, sm: 12, lg: 6}} py={{lg: 0}}>
						<Flex align="center" gap="sm" justify="flex-end">
							<ExportableFieldActions
								field={field}
								includedCount={includedCount}
								setIncludedList={setIncludedList}
							/>
							{dragHandle}
						</Flex>
					</GridCol>
				)}
			</Grid>
		</Card>
	);
};

/**
 * ✅ Memoize to prevent unnecessary re-renders.
 * Only re-render if:
 * - The field ID changes
 * - The dragging state changes
 */
export default memo(
	ExportableField,
	(prev, next) =>
		prev.field._id === next.field._id &&
		prev.isDragging === next.isDragging &&
		prev.withActions === next.withActions
);
