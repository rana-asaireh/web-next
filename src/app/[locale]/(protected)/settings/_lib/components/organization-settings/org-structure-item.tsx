import {ReactNode} from 'react';
import {IOrganizationItemProps} from '@settings/_lib/models/org-structure/org-structure.interface';
import {Box, Group, Text, Stack, Flex, Avatar} from '@mantine/core';
import {formatOrgStructureLevels} from '@settings/_lib/utils/org-structure/org-structure';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {getFieldTranslation, getStreamableFileUrl} from '@bloovo/web-core/utils';
import OrgStructureItemActions from './org-structure-item-actions';
import {useLocale, useTranslations} from 'next-intl';
import {miscColors} from '@theme/_lib/utils/theme.constant';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {KbImage, KbWorkflowStepper} from '@bloovo/web-core/ui';
import {KbLogo} from '@core-adapter/_lib/components/kb-logo/kb-logo';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';

const OrgStructureItem = ({
	organization,
	activeStep,
	withDeleteButton = true,
	onLevelChange
}: IOrganizationItemProps): ReactNode => {
	const t = useTranslations('org_structure_settings');
	const locale = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const {logo, levels, deleted} = organization ?? {};
	const organizationName = getFieldTranslation({
		field: organization,
		locale: locale
	});
	const rawLogoId = logo?.translations?.[locale] || logo?.logo;
	const logoSrc = rawLogoId
		? getStreamableFileUrl({
				id: rawLogoId,
				fileApiConfig: FILE_API_CONFIG,
				isServerSide: true
			})
		: undefined;

	return (
		<KbListPrimaryCard>
			<Flex direction="column" justify="center">
				{organization && (
					<Flex justify="space-between" gap="lg">
						<Group gap="md" pb="md" align="center" wrap="nowrap">
							<Box w={80} miw={80} h={80}>
								{!logoSrc ? (
									<Avatar size={80} radius="sm" variant="default">
										<KbLogo />
									</Avatar>
								) : (
									<KbImage
										schema={{
											src: logoSrc,
											radius: 'sm',
											height: 80,
											width: 80,
											withBorder: true,
											padding: 'sm'
										}}
									/>
								)}
							</Box>
							<Stack gap="0">
								<Text fw="bold" className="break-word">
									{organizationName}
								</Text>
								<Text c={miscColors[9]} fz="sm">
									{t('total_no_of_levels')}: {levels?.length}
								</Text>
							</Stack>
						</Group>
						<OrgStructureItemActions
							org={organization}
							withDeleteButton={withDeleteButton}
							deleted={!!deleted}
						/>
					</Flex>
				)}

				<KbWorkflowStepper
					activeStep={activeStep || organization?.levels?.[0]?._id}
					activeStepBackground="var(--mantine-color-primary-filled)"
					onClick={({stageId}) => onLevelChange?.(stageId)}
					stepsList={formatOrgStructureLevels({levels: organization?.levels, t})}
					textSchema={{w: '100%', maw: 110}}
					disabled={withDeleteButton}
				/>
			</Flex>
		</KbListPrimaryCard>
	);
};

export default OrgStructureItem;
