import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {Flex, Group, Stack, Text} from '@mantine/core';
import {KbImage} from '@bloovo/web-core/ui';
import {IconUserFilled} from '@tabler/icons-react';
import React from 'react';
import {useLocale} from 'next-intl';
import {DeleteAgencyCandidate} from '@agency/_lib/components/applications/delete-agency-candidate-modal';
import {useAgencyCandidateCard} from '@agency/_lib/hooks/uploaded-job-applications/agency-candidate-card';
import {IUploadedJobAgentCandidatesItem} from '@agency/_lib/models/uploaded-job-applications.interface';

export const AgencyCandidateCard = ({applicant}: {applicant: IUploadedJobAgentCandidatesItem}): React.ReactElement => {
	const locale = useLocale();
	const {
		profilePictureSrc,
		agencyApplicationsListItemData,
		onCloseDeleteModal,
		isDeleteModalOpened,
		onOpenDeleteModal,
		id,
		handleDelete,
		isLoadingDeleteCandidate,
		candidate_name
	} = useAgencyCandidateCard({applicant});

	return (
		<KbListPrimaryCard>
			<Flex direction={{base: 'column', md: 'row'}} gap="md" align={{md: 'center'}} justify="space-between">
				<Group wrap="nowrap" align={'flex-start'}>
					<Flex w={150} h={150} justify="center" align="center" bdrs="md" bg="primary.1">
						<KbImage
							schema={{
								src: profilePictureSrc,
								radius: 'md',
								height: 150,
								width: 150,
								withBorder: false,
								fit: 'fill',
								defaultIcon: (
									<IconUserFilled stroke={2} size={40} color="var(--mantine-color-primary-filled)" />
								)
							}}
						/>
					</Flex>
					<Stack gap="xs">
						{agencyApplicationsListItemData.map(
							({value, label, valuePrefix, valueColor, valueTextTransform, fontSize, fw, name}) => {
								return name === 'full_name' ? (
									<Text
										fz={fontSize ? fontSize : '13px'}
										c={valueColor}
										tt={valueTextTransform}
										fw={fw}
									>
										{value}
									</Text>
								) : (
									label && value && (
										<Group align="flex-start" justify={'flex-start'} gap="xs">
											{label && value && <Text fz={fontSize ? fontSize : '13px'}>{label}:</Text>}
											{value && (
												<Flex align={locale === 'AR' ? 'revert' : 'flex-start'}>
													<Text
														fz={fontSize ? fontSize : '13px'}
														c={valueColor}
														tt={valueTextTransform}
													>
														{valuePrefix}
													</Text>
													<Text
														fz={fontSize ? fontSize : '13px'}
														c={valueColor}
														tt={valueTextTransform}
														fw={fw}
													>
														{value}
													</Text>
												</Flex>
											)}
										</Group>
									)
								);
							}
						)}
					</Stack>
				</Group>
				<DeleteAgencyCandidate
					onCloseDeleteModal={onCloseDeleteModal}
					onOpenDeleteModal={onOpenDeleteModal}
					isDeleteModalOpened={isDeleteModalOpened}
					id={id}
					handleDelete={handleDelete}
					isLoadingDelete={isLoadingDeleteCandidate}
					candidate_name={candidate_name}
				/>
			</Flex>
		</KbListPrimaryCard>
	);
};
