'use client';

import {KbButton} from '@bloovo/web-core/ui';
import {KbBackWithTitle} from '@core-adapter/_lib/components/kb-back-with-title/kb-back-with-title';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Box, Divider, Flex, Grid, SimpleGrid, Stack, Text, ThemeIcon} from '@mantine/core';
import {IconCalendarEvent, IconCalendarX, IconClockHour5, IconMapPin} from '@tabler/icons-react';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/routes.constants';
import {ReactNode} from 'react';

const JobSeekerCoursesDetails = (): ReactNode => {
	const info = {
		date_created: {
			icon: IconCalendarEvent,
			value: '29 Aug, 2023'
		},
		date_closed: {
			icon: IconCalendarX,
			value: '29 Sep, 2023'
		},
		duration: {
			icon: IconClockHour5,
			value: '3 months'
		}
	};

	return (
		<Stack>
			<KbBackWithTitle title="Course Details" route={JOBSEEKER_ROUTES.ALL_COURSES} />
			<KbListPrimaryCard>
				<Stack>
					<Box>
						<Text>Course Title</Text>
						<Text>
							<IconMapPin /> hello
						</Text>
					</Box>
					<Box>
						<KbButton
							schema={{
								label: 'apply',
								fullWidth: false
							}}
						/>
					</Box>
				</Stack>
			</KbListPrimaryCard>
			<SimpleGrid cols={3}>
				{/* TODO: use khalid component pillinfo */}
				{Object.keys(info).map((key) => {
					const item = info[key as keyof typeof info];
					const Icon = item.icon;

					return (
						<KbListPrimaryCard key={key}>
							<Flex w="100%" align="center" gap="md">
								<ThemeIcon size="md" variant="light">
									<Icon />
								</ThemeIcon>
								<Box>
									<Text fw="bold">{key}</Text>
									<Text>{item.value}</Text>
								</Box>
							</Flex>
						</KbListPrimaryCard>
					);
				})}
			</SimpleGrid>
			<Grid>
				<Grid.Col span={{base: 12, lg: 8}}>
					<KbListPrimaryCard>
						<Text>Course Description</Text>
						<Text> hello</Text>
						<Divider my="sm" />
						<Text>Course Content</Text>
						<Text> hello</Text>
						<Divider my="sm" />
						<Text>Instructor</Text>
						<Text> hello</Text>
					</KbListPrimaryCard>
				</Grid.Col>
				<Grid.Col span={{base: 12, lg: 4}}>
					<KbListPrimaryCard>
						<Text>Course Description</Text>
						<Text> hello</Text>
						<Divider my="sm" />
						<Text>Course Content</Text>
						<Text> hello</Text>
						<Divider my="sm" />
						<Text>Instructor</Text>
						<Text> hello</Text>
					</KbListPrimaryCard>
				</Grid.Col>
			</Grid>
		</Stack>
	);
};

export default JobSeekerCoursesDetails;
