'use client';

import React from 'react';
import {Box, CardSection, Divider, Flex, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {formatDateTime} from '@bloovo/web-core/utils';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {IFolderCardProps} from '@folders/_lib/models/folder.interface';
import {FOLDERS_PERMISSIONS} from '@folders/_lib/permissions/folder.permissions';
import {FOLDER_ROUTES} from '@folders/_lib/constants/routes.constants';
import {Locale} from '@/i18n/i18n-config';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {FolderModal} from '@folders/_lib/components/folders-list/folder-modal';
import {useFolderCardActions} from '@folders/_lib/hooks/folders-list/use-folder-actions';
import FolderIcon from '@folders/_lib/components/folders-list/folder-icon';

export const FolderCard = ({folder}: IFolderCardProps): React.ReactElement => {
	const {handleClickEdit, handleClickDeleteOrRestore, isOpen, selectedFolder, handleCloseModal} =
		useFolderCardActions({folder});
	const t = useTranslations('folders');
	const locale = useLocale() as Locale;
	const {name = '', created_at, updated_at, created_by, updated_by, deleted, _id} = folder;
	const createdLabel = created_by?.full_name ? t('created_by') : t('created_at');
	const updatedLabel = updated_by?.full_name ? t('last_modified_by') : t('last_modified_at');

	return (
		<>
			<KbListPrimaryCard>
				<Flex direction="column" gap="xs">
					<Flex justify="space-between" align="flex-start">
						<Box c="var(--mantine-color-primary-5)">
							<FolderIcon />
						</Box>
						<Flex gap={4}>
							<KbListSecondaryCardActions
								requiredPermissions={{
									add: [],
									edit: FOLDERS_PERMISSIONS.canUpdateFolder().requiredPermissions!,
									deleteRestore: FOLDERS_PERMISSIONS.canDeleteFolder().requiredPermissions!
								}}
								item={{
									...folder,
									type: folder.type || 'folder',
									translations: folder.translations || {},
									canDeleted: !deleted,
									canRestore: deleted
								}}
								itemTitle={name}
								t={t}
								onClickEditButton={() => handleClickEdit()}
								onClickDeleteButton={({actionType}) =>
									handleClickDeleteOrRestore(actionType as 'delete' | 'restore')
								}
								actionsModalSchema={{
									type: 'danger',
									closeLabel: t('close'),
									submitLabel: t('submit')
								}}
							/>
						</Flex>
					</Flex>
					<KbLink href={FOLDER_ROUTES.FOLDER_DETAILS(_id, 'active_complete')} underline="hover">
						<KbTruncatedText tooltipText={name} textSchema={{fw: 600, maw: 'fit-content'}}>
							{name}
						</KbTruncatedText>
					</KbLink>
					<CardSection inheritPadding={false}>
						<Divider color="gray.3" mb="sm" mt="sm" />
					</CardSection>
					{(created_by?.full_name || created_at) && (
						<>
							<Text fw={600} size="sm">
								{createdLabel}
							</Text>
							<Text size="sm" c="gray.6">
								{created_by?.full_name}{' '}
								{created_at &&
									formatDateTime({
										locale: locale.toUpperCase() as LanguagesAbbreviations,
										date: new Date(created_at)
									})}
							</Text>
						</>
					)}
					{(updated_by?.full_name || updated_at) && (
						<>
							<Text fw={600} size="sm" mt="xs">
								{updatedLabel}
							</Text>
							<Text size="sm" c="gray.6">
								{updated_by?.full_name || created_by?.full_name}{' '}
								{updated_at &&
									formatDateTime({
										locale: locale.toUpperCase() as LanguagesAbbreviations,
										date: new Date(updated_at)
									})}
							</Text>
						</>
					)}
				</Flex>
			</KbListPrimaryCard>
			<FolderModal
				folder={selectedFolder}
				isOpen={isOpen}
				modalTitle={t('update')}
				submitLabel={t('update')}
				onClose={handleCloseModal}
			/>
		</>
	);
};

export default FolderCard;
