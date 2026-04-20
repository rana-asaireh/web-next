import {getFieldTranslation} from '@bloovo/web-core/utils';
import {Badge, Box, Divider, Flex, Group, Stack, Text, Title} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {KbNoResultWrapper} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {formatDateTime} from '@bloovo/web-core/utils';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import ProcessLogsLoading from '@jobs/_lib/components/hiring-process/candidate-hiring-process-management-panel/process-log/process-logs-loading';
import {IDashboardProcessLogsProps} from '@dashboard/_lib/models/dashboard-activities.interface';
import DashboardProcessLogDocument from './dashboard-process-log-document';
import {resolveProcessLogComment} from '@dashboard/_lib/utils/dashboard-process-logs';

const DashboardProcessLogs = ({
	processLogs,
	isLoading,
	fullName,
	jobTitle
}: IDashboardProcessLogsProps): React.ReactNode => {
	const t = useTranslations('dashboard');
	const locale = useLocale().toUpperCase() as LanguagesAbbreviations;

	if (isLoading) return <ProcessLogsLoading />;
	if (!processLogs.length) return <KbNoResultWrapper />;

	return (
		<Stack>
			{processLogs.map(
				({stage, moved_back, created_by, created_at, _id, comments: entryComments}, entryIndex) => {
					const stageName = getFieldTranslation({field: stage, locale}) || stage?.name || '';
					const movedLabel = moved_back ? t('moved_back_to') : t('moved_to');
					const {first_name, last_name, full_name} = created_by ?? {};
					const creatorName = full_name ?? (first_name ? `${first_name} ${last_name ?? ''}`.trim() : null);

					return (
						<Stack key={_id ?? entryIndex}>
							<Box>
								{created_at && (
									<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING} mb={4}>
										{formatDateTime({date: new Date(created_at), locale}).replace('-', '')}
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

								{!!(entryComments ?? []).length && (
									<Stack gap="xs" mt="md" ps="md">
										{(entryComments ?? []).map(
											({by, delegatee, reason, comment: commentWords = [], at}, commentIndex) => {
												const {commentBy, commentText, hasDocument, isRejectionReason} =
													resolveProcessLogComment({
														by,
														delegatee,
														commentWords,
														reason,
														stageName,
														fullName,
														jobTitle,
														t
													});

												return (
													<Box key={commentIndex}>
														{commentBy && (
															<Title order={6} fz={14} fw={600} mb={2}>
																{commentBy}
															</Title>
														)}
														{at && (
															<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING} mb={4}>
																{formatDateTime({date: new Date(at), locale}).replace(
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
															<Flex px="sm" wrap="wrap" gap={4} align="center">
																<Text
																	c={LAYOUT_COLORS.HEADING}
																	fz="sm"
																	className="white-space-pre-line"
																>
																	{commentText}
																</Text>
																{hasDocument && (
																	<DashboardProcessLogDocument fileKey={reason!} />
																)}
																{isRejectionReason && (
																	<Text c={LAYOUT_COLORS.HEADING} fz="sm">
																		{t('log_rejection_reason')}
																		{reason!.startsWith('talent_acquisition.') &&
																		!reason!.includes(' ')
																			? t(
																					reason!
																						.replace(
																							'talent_acquisition.',
																							''
																						)
																						.toLowerCase() as Parameters<
																						typeof t
																					>[0]
																				)
																			: reason}
																		&quot;
																	</Text>
																)}
															</Flex>
														</Badge>
													</Box>
												);
											}
										)}
									</Stack>
								)}

								<Group gap="xs" mt="sm">
									<Text fz="sm" c={LAYOUT_COLORS.SUB_HEADING}>
										{t('at_stage')}:
									</Text>
									<Text fz="sm" fw={600} c={LAYOUT_COLORS.INFO_HEADING}>
										{stageName}
									</Text>
								</Group>
							</Box>

							{entryIndex !== processLogs.length - 1 && <Divider />}
						</Stack>
					);
				}
			)}
		</Stack>
	);
};

export default DashboardProcessLogs;
