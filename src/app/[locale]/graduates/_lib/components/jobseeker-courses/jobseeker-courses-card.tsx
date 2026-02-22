'use client';

import {handleRouting} from '@auth/_lib/utils/routes-management';
import {KbButton, KbListPrimaryCard} from '@bloovo/web-core/ui';
import {Box, Divider, Flex, SimpleGrid, Stack, Text} from '@mantine/core';
import {IconClockHour5, IconLayoutGrid, IconWorld, IconLocation} from '@tabler/icons-react';
import {JOBSEEKER_ROUTES} from '@users/_lib/constants/routes.constants';
import {useRouter} from 'next/navigation';
import {ReactNode} from 'react';

const JobseekerCourseCard = (): ReactNode => {
	const info = {
		location: {
			icon: IconLocation,
			value: 'online'
		},
		sector: {
			value: 'IT',
			icon: IconLayoutGrid
		},
		duration: {
			value: '3 months',
			icon: IconClockHour5
		},
		language: {
			value: 'Arabic',
			icon: IconWorld
		}
	};

	const router = useRouter();
	const handleViewAndApply = ({_id}: {_id: string}): void => {
		router.push(JOBSEEKER_ROUTES.COURSE_DETAILS.replace('[id]', _id));
		handleRouting({router, targetUrl: JOBSEEKER_ROUTES.COURSE_DETAILS.replace('[id]', _id)});
	};

	return (
		<KbListPrimaryCard schema={{p: 0, bd: 'none', shadow: 'none', bdrs: 'lg'}}>
			<Stack gap="sm">
				<Stack gap="sm" p="md">
					<Text fw="700">Project Details</Text>
					<Flex justify="space-between" align="flex-start" gap="sm" direction={{base: 'column', sm: 'row'}}>
						<Box>
							<Text fz="sm" c="gray.7">
								Tulkarm, Palestine
							</Text>
							<Text fz="sm" c="gray.7">
								Posted On: 29 Aug, 2023
							</Text>
							<Text fz="sm" c="gray.7">
								Closes On: 29 Sep, 2023
							</Text>
						</Box>
						<SimpleGrid w={{base: '100%', sm: 'auto'}} cols={{base: 2, xl: 4}} spacing="md">
							{Object.keys(info).map((key) => {
								const item = info[key as keyof typeof info];
								const Icon = item.icon;

								return (
									<Stack gap="xs" key={key}>
										<Text c="gray.7" tt="uppercase">
											{key}
										</Text>
										<Flex
											key={key}
											align="center"
											bd="1px solid var(--mantine-color-disabled-border)"
											bdrs="lg"
											p="sm"
											bg="gray.0"
											gap="xs"
											miw={{base: '50%', md: '161px'}}
										>
											<Icon size="18px" color="var(--mantine-primary-color-filled)" />
											<Text>{item.value}</Text>
										</Flex>
									</Stack>
								);
							})}
						</SimpleGrid>
					</Flex>
				</Stack>
				<Divider mb="sm" />
				<Box px="md" pb="md">
					<KbButton
						schema={{
							label: 'View & Apply',
							fullWidth: false
						}}
						onClick={() => handleViewAndApply({_id: '123'})}
					/>
				</Box>
			</Stack>
		</KbListPrimaryCard>
	);
};

export default JobseekerCourseCard;
