import React from 'react';
import {Card, Table, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {ISurveyBuilderListPreviewMarkingCriteriaHeaderProps} from '@settings/_lib/models/survey-builder-list.interface';

/**
 * Displays the marking criteria header with scale values.
 */
export const SurveyBuilderListPreviewMarkingCriteriaHeader: React.FC<
	ISurveyBuilderListPreviewMarkingCriteriaHeaderProps
> = ({markingCriteria}) => {
	const t = useTranslations('survey_builder_list');

	return (
		<Card withBorder p="md">
			<Text fw={600} mb="sm">
				{t('marking_criteria')}
			</Text>
			<Table striped highlightOnHover withTableBorder withColumnBorders>
				<Table.Thead>
					<Table.Tr>
						<Table.Th>{t('criteria_name')}</Table.Th>
						<Table.Th ta="center">{t('value')}</Table.Th>
					</Table.Tr>
				</Table.Thead>
				<Table.Tbody>
					{markingCriteria.map((criterion, index) => (
						<Table.Tr key={index}>
							<Table.Td>{criterion.name}</Table.Td>
							<Table.Td ta="center">{criterion.value}</Table.Td>
						</Table.Tr>
					))}
				</Table.Tbody>
			</Table>
		</Card>
	);
};
