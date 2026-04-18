'use client';

import {getFieldTranslation} from '@bloovo/web-core/utils';
import {Badge, Box, Divider, Flex, Stack, Text, Title} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {KbNoResultWrapper} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {formatDateTime} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import ProcessLogsLoading from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/process-logs-loading';
import {IDashboardProcessLogsProps} from '@dashboard/_lib/models/dashboard-activities.interface';

const DashboardProcessLogs = ({
	processLogs,
	isLoading,
	fullName,
	jobTitle
}: IDashboardProcessLogsProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale() as LanguagesAbbreviations;
	const lang = locale.toUpperCase();

	if (isLoading) return <ProcessLogsLoading />;
	if (!processLogs.length) return <KbNoResultWrapper />;

	return (
		<Stack gap="md">
			{processLogs.map((entry, entryIndex) => {
				const stageName = getFieldTranslation({field: entry.stage, locale: lang}) || entry.stage?.name || '';
				const movedLabel = entry.moved_back ? t('moved_back_to') : t('moved_to');
				const creatorName =
					entry.created_by?.full_name ??
					(entry.created_by?.first_name
						? `${entry.created_by.first_name} ${entry.created_by.last_name ?? ''}`.trim()
						: null);

				return (
					<Stack key={entry._id ?? entryIndex} gap="md">
						<Box>
							{entry.created_at && (
								<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING} mb={4}>
									{formatDateTime({date: new Date(entry.created_at), locale}).replace('-', '')}
								</Text>
							)}

							<Title order={6} fz={15} fw={600} mb="sm">
								{creatorName ?? fullName}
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
								<Flex px="sm">
									<Text c={LAYOUT_COLORS.HEADING} fz="sm">
										{movedLabel} {stageName}
									</Text>
								</Flex>
							</Badge>

							{!!(entry.comments ?? []).length && (
								<Stack gap="xs" mt="md" ps="md">
									{(entry.comments ?? []).map((comment, commentIndex) => {
										const commentBy =
											comment.by?.full_name ??
											comment.delegatee?.full_name ??
											comment.by?.first_name;

										const commentText = (comment.comment ?? [])
											.map((word) => {
												if (word.startsWith('talent_acquisition.') && !word.includes(' ')) {
													const key = word.slice('talent_acquisition.'.length) as Parameters<
														typeof t
													>[0];

													return t(key, {
														stageName,
														candidate_name: fullName,
														job_title: jobTitle ?? ''
													});
												}

												return word;
											})
											.join(' ');

										return (
											<Box key={commentIndex}>
												{commentBy && (
													<Title order={6} fz={14} fw={600} mb={2}>
														{commentBy}
													</Title>
												)}
												{comment.at && (
													<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING} mb={4}>
														{formatDateTime({date: new Date(comment.at), locale}).replace(
															'-',
															''
														)}
													</Text>
												)}
												<Badge
													w="fit-content"
													h="fit-content"
													radius="sm"
													fs="italic"
													tt="none"
													bg="gray.2"
													py="sm"
												>
													<Flex px="sm" wrap="wrap" gap={4}>
														<Text
															c={LAYOUT_COLORS.HEADING}
															fz="sm"
															className="white-space-pre-line"
														>
															{commentText}
														</Text>
														{comment.reason && (
															<Text c={LAYOUT_COLORS.HEADING} fz="sm">
																{t('log_rejection_reason')}
																{comment.reason.startsWith('talent_acquisition.') &&
																!comment.reason.includes(' ')
																	? t(
																			comment.reason
																				.replace('talent_acquisition.', '')
																				.toLowerCase() as Parameters<
																				typeof t
																			>[0]
																		)
																	: comment.reason}
																&quot;
															</Text>
														)}
													</Flex>
												</Badge>
											</Box>
										);
									})}
								</Stack>
							)}

							<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING} mt="sm">
								{t('at_stage_v2', {stageName})}
							</Text>
						</Box>

						{entryIndex !== processLogs.length - 1 && <Divider />}
					</Stack>
				);
			})}
		</Stack>
	);
};

export default DashboardProcessLogs;
