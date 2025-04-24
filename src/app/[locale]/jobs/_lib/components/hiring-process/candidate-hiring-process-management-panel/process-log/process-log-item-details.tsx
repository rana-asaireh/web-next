'use client';

import {Anchor, Badge, Flex, Group, Stack, Text, Title} from '@mantine/core';
import React from 'react';
import {
	IProcessLogComment,
	IProcessLogCreatedBy,
	IProcessLogStage
} from './models/process-logs.interface';
import {useLocale, useTranslations} from 'next-intl';
import {LAYOUT_COLORS} from '@/core/ui/theme/constants';
import {formatDateTime} from '@/core/utils/time';
import {getProcessLogStage} from '@jobs/_lib/utils/process-logs';
import {useLogsDetails} from './hooks/use-logs-details';
import {LanguagesAbbreviations} from '@/core/models/translation.interface';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

const ProcessLogItemDetails = ({
	log,
	stage,
	createdAt,
	fullName,
	createdBy,
	jobTitle
}: {
	log: IProcessLogComment;
	stage: IProcessLogStage;
	createdAt: string;
	fullName: string;
	createdBy: IProcessLogCreatedBy;
	jobTitle?: string;
}): React.ReactNode => {
	const t = useTranslations('process_log');
	const locale = useLocale();
	const {document, getActionText} = useLogsDetails({
		log,
		jobTitle,
		fullName,
		companyName: createdBy?.companyName,
		t
	});
	const logStage = getProcessLogStage({stage, locale});
	const documentUrl = document?.url;

	return (
		<Stack gap="0" mb={documentUrl ? 'md' : 0}>
			<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING}>
				{formatDateTime({
					date: new Date(createdAt),
					locale: locale as LanguagesAbbreviations
				}).replace('-', '')}
			</Text>
			<Title order={6} fz={15} fw={600} mb="sm">
				{createdBy?.fullName || createdBy?.companyName}
			</Title>
			<Badge
				w="fit-content"
				h="fit-content"
				radius="sm"
				fs="italic"
				tt="none"
				bg="gray.2"
				py="sm"
			>
				<Flex px="sm" justify="start" wrap="wrap">
					<Text
						c={LAYOUT_COLORS.HEADING}
						fz="sm"
						ta="start"
						className="white-space-pre-line"
					>
						{getActionText()}
					</Text>
					{documentUrl && (
						<>
							<Text c={LAYOUT_COLORS.HEADING} fz="sm" pe="xs">
								{t('comma')}
							</Text>
							<Anchor
								pe="xs"
								fz="sm"
								href={documentUrl}
								target="_blank"
							>
								{t('check_here')}
							</Anchor>
						</>
					)}
				</Flex>
			</Badge>
			{logStage && (
				<Group gap="sm" mt="sm">
					<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING}>
						{t('at_stage')}:
					</Text>
					<Text fz="sm" fw={600} c={LAYOUT_COLORS.INFO_HEADING}>
						{logStage}
					</Text>
				</Group>
			)}
		</Stack>
	);
};

export default ProcessLogItemDetails;
