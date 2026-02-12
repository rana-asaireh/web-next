'use client';

import React from 'react';
import {Box, Card, Divider, Flex, Text} from '@mantine/core';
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
import {FolderModal} from '@folders/_lib/components/folder-modal';
import {useFolderActions} from '@folders/_lib/hooks/use-folder-actions';
import FolderIcon from '@folders/_lib/components/folder-icon';

export const FolderCard = ({folder}: IFolderCardProps): React.ReactElement => {
	const {handleClickEdit, submitFolder, isOpenFolderModal, selectedFolder, handleCloseModal} = useFolderActions();
	const t = useTranslations('folders');
	const tOthers = useTranslations('others');
	const locale = useLocale() as Locale;
	const {name = '', created_at, updated_at, created_by, updated_by, deleted, _id} = folder;
	const createdLabel = created_by?.full_name ? t('created_by') : t('created_at');
	const updatedLabel = updated_by?.full_name ? t('last_modified_by') : t('last_modified_at');

	return (
		<>
			<KbListPrimaryCard>
				<Flex direction="column" gap="xs">
					<Flex justify="space-between" align="flex-start">
						<Box c="primary">
							<FolderIcon />
						</Box>
						<KbListSecondaryCardActions
							requiredPermissions={{
								add: [],
								edit: FOLDERS_PERMISSIONS.canUpdateFolder().requiredPermissions || [],
								deleteRestore: FOLDERS_PERMISSIONS.canDeleteFolder().requiredPermissions || []
							}}
							item={{
								...folder,
								canDeleted: !deleted,
								canRestore: deleted
							}}
							itemTitle={name}
							t={t}
							onClickEditButton={() => handleClickEdit(folder)}
							onClickDeleteButton={({actionType}) =>
								submitFolder({
									actionType: actionType as 'delete' | 'restore',
									payload: {
										_id: folder._id,
										name: folder.name
									}
								})
							}
							actionsModalSchema={{
								closeLabel: t('close'),
								submitLabel: t('submit')
							}}
						/>
					</Flex>
					<KbLink href={FOLDER_ROUTES.FOLDER_DETAILS(_id)} underline="hover" styleProps={{c: 'misc.6'}}>
						<KbTruncatedText tooltipText={name} textSchema={{fw: 600, maw: 'fit-content', c: 'misc.6'}}>
							{name}
						</KbTruncatedText>
					</KbLink>
					<Card.Section inheritPadding={false}>
						<Divider my="sm" />
					</Card.Section>
					{(created_by?.full_name || created_at) && (
						<>
							<Text fw={600} size="sm">
								{createdLabel}
							</Text>
							<Text size="sm" c="gray.6">
								{created_by?.full_name}
								{created_by?.full_name && created_at && ` ${tOthers('on')} `}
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
								{updated_by?.full_name || created_by?.full_name}
								{(updated_by?.full_name || created_by?.full_name) && updated_at && ` ${tOthers('on')} `}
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
				isOpenFolderModal={isOpenFolderModal}
				modalTitle={t('update')}
				submitLabel={t('update')}
				onClose={handleCloseModal}
			/>
		</>
	);
};

export default FolderCard;
