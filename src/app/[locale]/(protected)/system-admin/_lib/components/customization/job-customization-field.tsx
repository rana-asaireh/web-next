'use client';

import {ReactNode} from 'react';
import {KbInputsRenderer, KbTruncatedText} from '@bloovo/web-core/ui';
import {getFieldTranslation} from '@bloovo/web-core/utils';
import {Card, Flex, Grid, Group, Text} from '@mantine/core';
import {getExportableFieldSchema} from '@settings/_lib/utils/exportable-fields';
import {useLocale, useTranslations} from 'next-intl';
import {getJobCustomizationDisabledSwitchSchema} from '@system-admin/_lib/utils/customization';
import {IJobCustomizationFieldProps} from '@system-admin/_lib/models/customization.interface';

const JobCustomizationField = ({
	field,
	showDisableFieldsToggle = false,
	onFieldDisabledToggled
}: IJobCustomizationFieldProps): ReactNode => {
	const t = useTranslations('exportable_fields');
	const locale = useLocale();
	const fieldName = getFieldTranslation({field, locale});

	return (
		<Card key={field._id} radius="sm" px="lg" mih="52px">
			<Grid align="center">
				<Grid.Col span={showDisableFieldsToggle ? 10 : 12} py="xs">
					<Flex wrap="nowrap" align="center">
						<Group gap="sm" wrap="nowrap">
							<KbInputsRenderer inputSchema={getExportableFieldSchema({fieldId: field._id})} />
							{field.is_exportable && <Text>{field.index}</Text>}
						</Group>
						<KbTruncatedText
							tooltipText={`${fieldName}${field.extra ? ` (${t('extra_field')})` : ''}`}
							textSchema={{
								px: 'md',
								maw: {sm: '300px'},
								style: {direction: locale === 'ar' ? 'rtl' : 'ltr'}
							}}
						>
							{fieldName}
							{field.extra && (
								<sup
									style={{
										color: 'var(--mantine-color-blue-6)',
										fontSize: '10px'
									}}
								>
									* {t('extra_field')}
								</sup>
							)}
						</KbTruncatedText>
					</Flex>
				</Grid.Col>
				{showDisableFieldsToggle && (
					<Grid.Col span={2} py="xs">
						<Group justify="flex-end">
							<KbInputsRenderer
								inputSchema={getJobCustomizationDisabledSwitchSchema({
									fieldId: field._id,
									checked: !!field.disabled
								})}
								onInputChange={({inputValue}) => onFieldDisabledToggled?.(field._id, !!inputValue)}
							/>
						</Group>
					</Grid.Col>
				)}
			</Grid>
		</Card>
	);
};

export default JobCustomizationField;
