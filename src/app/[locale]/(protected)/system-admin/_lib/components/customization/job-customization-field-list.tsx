'use client';

import {Card, Center, Flex, ScrollArea, Stack, Text, Title} from '@mantine/core';
import {ReactNode, useEffect} from 'react';
import {KbNoResultWrapper} from '@core-adapter/_lib/components/kb-no-result-wrapper/kb-no-result-wrapper';
import JobCustomizationField from '@system-admin/_lib/components/customization/job-customization-field';
import {useFormContext} from 'react-hook-form';
import {JobCustomizationFieldsSkeleton} from './job-customization-fields-skeleton';
import {IJobCustomizationFieldListProps} from '@system-admin/_lib/models/customization.interface';

const JobCustomizationFieldList = ({
	title,
	fields,
	isLoadingFields,
	headerRight,
	showDisableFieldsToggle = false,
	onFieldDisabledToggled
}: IJobCustomizationFieldListProps): ReactNode => {
	const isEmptyList = !fields.length;
	const {setValue} = useFormContext();

	useEffect(() => {
		fields.forEach((field) => {
			setValue(`job_customization_disabled_${field._id}`, !!field.disabled, {shouldDirty: false});
		});
	}, [fields, setValue]);

	const renderedFieldsList = (
		<Stack gap="xs">
			{fields.map((field, index) => (
				<JobCustomizationField
					key={field._id}
					field={{...field, index: index + 1}}
					showDisableFieldsToggle={showDisableFieldsToggle}
					onFieldDisabledToggled={onFieldDisabledToggled}
				/>
			))}
		</Stack>
	);

	if (isLoadingFields) return <JobCustomizationFieldsSkeleton showDisableFieldsToggle={showDisableFieldsToggle} />;

	return (
		<Stack gap="sm">
			<Card radius="sm">
				<Flex align="center" justify="space-between">
					<Title fz={18} fw={500}>
						{title}
					</Title>
					<Text fz={18} fw="normal">
						{headerRight}
					</Text>
				</Flex>
			</Card>
			{isEmptyList ? (
				<Center h={{base: '40vh', sm: '80vh'}}>
					<KbNoResultWrapper />
				</Center>
			) : (
				<>
					<ScrollArea.Autosize mah="40vh" hiddenFrom="sm">
						{renderedFieldsList}
					</ScrollArea.Autosize>
					<ScrollArea h="80vh" visibleFrom="sm">
						{renderedFieldsList}
					</ScrollArea>
				</>
			)}
		</Stack>
	);
};

export default JobCustomizationFieldList;
