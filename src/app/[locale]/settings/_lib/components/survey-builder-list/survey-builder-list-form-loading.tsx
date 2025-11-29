import React from 'react';
import {
	Box,
	Divider,
	Flex,
	Grid,
	GridCol,
	Skeleton,
	Stack
} from '@mantine/core';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {SurveyBuilderListCategorySelectionLoading} from './survey-builder-list-category-selection-loading';

export const SurveyBuilderListFormLoading: React.FC = () => {
	return (
		<Stack>
			{/* Basic Details Card */}
			<KbListPrimaryCard>
				<Grid>
					{/* Survey Name Input */}
					<GridCol span={{base: 12, lg: 6}}>
						<Stack gap="xs">
							<Skeleton height={20} width="30%" radius="sm" />
							<Skeleton height={40} radius="sm" />
						</Stack>
					</GridCol>

					{/* Category Selection Section */}
					<GridCol span={12}>
						<Stack gap="md">
							<Skeleton height={20} width="20%" radius="sm" />
							<SurveyBuilderListCategorySelectionLoading />
							<Divider my="sm" />
							<Box
								maw="auto"
								w={{base: '100%', md: 'fit-content'}}
							>
								<Skeleton height={40} width={200} radius="sm" />
							</Box>
						</Stack>
					</GridCol>
				</Grid>
			</KbListPrimaryCard>

			{/* Marking Criteria Section */}
			<KbListPrimaryCard>
				<Stack gap="md">
					<Skeleton height={20} width="25%" radius="sm" />
					<Grid>
						<GridCol span={{base: 12, md: 6}}>
							<Stack gap="xs">
								<Skeleton height={20} width="20%" radius="sm" />
								<Skeleton height={40} radius="sm" />
							</Stack>
						</GridCol>
						<GridCol span={{base: 12, md: 6}}>
							<Stack gap="xs">
								<Skeleton height={20} width="20%" radius="sm" />
								<Skeleton height={40} radius="sm" />
							</Stack>
						</GridCol>
					</Grid>
					<Box maw="auto" w={{base: '100%', md: 'fit-content'}}>
						<Skeleton height={36} width={150} radius="sm" />
					</Box>
				</Stack>
			</KbListPrimaryCard>

			{/* Recommendation Options Section */}
			<KbListPrimaryCard>
				<Stack gap="md">
					<Skeleton height={20} width="30%" radius="sm" />
					<Box maw="auto" w={{base: '100%', md: 'fit-content'}}>
						<Skeleton height={36} width={120} radius="sm" />
					</Box>
				</Stack>
			</KbListPrimaryCard>

			{/* Submit Button */}
			<Flex mt="md" justify="flex-end">
				<Skeleton height={40} width={150} radius="sm" />
			</Flex>
		</Stack>
	);
};
