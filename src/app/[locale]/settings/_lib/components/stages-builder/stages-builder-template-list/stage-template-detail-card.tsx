'use client';

import React from 'react';
import {Box, Flex, Text} from '@mantine/core';
import {useTranslations} from 'next-intl';
import {useDisclosure} from '@mantine/hooks';
import {KbButton} from '@bloovo/web-core/ui';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {SETTINGS_STAGE_BUILDER_PERMISSIONS} from '@settings/_lib/permissions/settings.stages-builder.permissions';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';
import {useCurrentUserContext} from '@/providers/current-user-provider';
import {IUserFullData} from '@users/_lib/models/user-data.interface';
import {StageTemplateNameFormModal} from '@settings/_lib/components/stages-builder/stages-builder-template-list/stage-template-name-form-modal';
import KbCardFormWrapperWithTitle from '@core-adapter/_lib/components/kb-card-form-wrapper-with-title/kb-card-form-wrapper-with-title';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import {STAGES_APIS} from '@settings/_lib/constants/api';
import {IStageTemplate} from '@settings/_lib/models/stages-builder/stage.interface';

export const StageTemplateDetailCard = ({template}: {template?: IStageTemplate}): React.ReactElement => {
	const t = useTranslations('stages_builder');
	const {settings: websiteSettings} = useWebsiteSettings();
	const {userFullData: user} = useCurrentUserContext();
	const [isEditModalOpen, {open: openEditModal, close: closeEditModal}] = useDisclosure(false);
	const handleTemplateUpdated = async (): Promise<void> => {
		await revalidateByBaseApiKeys({
			keysToRevalidate: [STAGES_APIS.GET_TEMPLATE_BY_ID(template?._id || '')]
		});
	};

	return (
		<>
			<Box>
				<Text fw="bold" mb="md">
					{t('update_template')}
				</Text>
				<KbCardFormWrapperWithTitle
					title={
						<Flex gap="lg">
							{Object.entries(template?.translations ?? {}).map(([lang, value]) => (
								<Flex key={lang} gap="xs">
									<Text>{lang}:</Text>
									<Text>{value?.name}</Text>
								</Flex>
							))}
						</Flex>
					}
				>
					<KbProtected
						{...SETTINGS_STAGE_BUILDER_PERMISSIONS.canCreateStagesBuilderTemplate({
							user: user as IUserFullData,
							websiteSettings
						})}
					>
						<Box m="md">
							<KbButton
								schema={{
									label: t('edit_template_details'),
									variant: 'light',
									fullWidth: false
								}}
								onClick={openEditModal}
							/>
						</Box>
					</KbProtected>
				</KbCardFormWrapperWithTitle>
			</Box>
			<StageTemplateNameFormModal
				actionType="update"
				opened={isEditModalOpen}
				onClose={closeEditModal}
				template={template}
				onTemplateUpdated={handleTemplateUpdated}
			/>
		</>
	);
};
