import {ReactNode} from 'react';
import {IOrganizationItemProps} from '@settings/_lib/models/org-structure/org-structure.interface';
import {Box, Group, Text, Stack, Flex} from '@mantine/core';
import {KbImage, KbListPrimaryCard, KbStepperTabs} from '@bloovo/web-core/ui';
import {formatOrgStructureLevels} from '@settings/_lib/utils/org-structure/org-structure';
import {FILE_API_CONFIG} from '@core-adapter/_lib/constant/inputs';
import {getStreamableFileUrl} from '@bloovo/web-core/utils';
import OrgStructureItemActions from './org-structure-item-actions';
import {useTranslations} from 'next-intl';
import {miscColors} from '@theme/_lib/utils/theme.constant';

const OrgStructureItem = ({organization, showHeader = true}: IOrganizationItemProps): ReactNode => {
	const t = useTranslations('org_structure_settings');

	return (
		<KbListPrimaryCard>
			<Flex direction="column" justify="center">
				{showHeader && organization && (
					<Flex justify="space-between">
						<Group gap="md" pb="md" align="center" wrap="nowrap">
							<Box w={80} miw={80} h={80}>
								<KbImage
									schema={{
										src: getStreamableFileUrl({
											id: organization.logo.logo,
											fileApiConfig: FILE_API_CONFIG
										}),
										alt: organization.name,
										width: 80,
										height: 80,
										radius: 'sm',
										withBorder: true
									}}
								/>
							</Box>

							<Stack gap="0">
								<Text fw="bold">{organization.name}</Text>
								<Text c={miscColors[9]} fz="sm">
									{t('total_no_of_levels')}: {organization.levels.length}
								</Text>
							</Stack>
						</Group>
						<OrgStructureItemActions org={organization} deleted={organization.deleted} />
					</Flex>
				)}

				<KbStepperTabs
					showCount={false}
					withAscCount={true}
					size="lg"
					backgroundColor="#f6f7fb"
					textSchema={{c: '#000'}}
					tabsList={formatOrgStructureLevels({levels: organization?.levels || [], t})}
				/>
			</Flex>
		</KbListPrimaryCard>
	);
};

export default OrgStructureItem;
