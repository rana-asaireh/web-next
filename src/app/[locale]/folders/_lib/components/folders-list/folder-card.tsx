'use client';

import React, {useState} from 'react';
import {Box, Divider, Flex, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {formatDateTime} from '@bloovo/web-core/utils';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {KbListPrimaryCard} from '@bloovo/web-core/ui';
import {IFolder} from '@folders/_lib/models/folders-list.interface';
import {FOLDER_ROUTES} from '@folders/_lib/constants/routes.constants';
import {FOLDERS_PERMISSIONS} from '@folders/_lib/permissions/folders-list.permissions';
import {Locale} from '@/i18n/i18n-config';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import classes from '@folders/_lib/styles/folder-card.module.css';
import {FolderModal} from '@folders/_lib/components/folders-list/folder-modal';

interface FolderCardProps {
	folder: IFolder;
	onDeleteClick: ({item, actionType}: {item: IFolder; actionType: 'delete' | 'restore'}) => Promise<void>;
}

export const FolderCard = ({folder, onDeleteClick}: FolderCardProps): React.ReactElement => {
	const t = useTranslations('folders');
	const locale = useLocale() as Locale;
	const {name, created_at, updated_at, created_by, updated_by, deleted, _id} = folder;
	const [isEditModalOpen, setIsEditModalOpen] = useState(false);

	const handleOpenFolder = () => {
		window.location.href = FOLDER_ROUTES.FOLDER_DETAILS_ANGULAR(_id, 'active_complete');
	};

	const handleEditClick = () => {
		setIsEditModalOpen(true);
	};

	const handleCloseModal = () => {
		setIsEditModalOpen(false);
	};

	const createdLabel = created_by?.full_name ? t('created_by') : t('created_at');
	const updatedLabel = updated_by?.full_name ? t('last_modified_by') : t('last_modified_at');

	const MAX_FOLDER_NAME_LENGTH = 34;
	const displayName =
		name && name.length > MAX_FOLDER_NAME_LENGTH ? `${name.substring(0, MAX_FOLDER_NAME_LENGTH)}...` : name || '';

	return (
		<>
			<KbListPrimaryCard
				schema={{
					withBorder: true,
					radius: 'md',
					shadow: 'sm',
					p: 'md'
				}}
			>
				<Flex direction="column" gap="xs" className={classes.card}>
					<Flex justify="space-between" align="flex-start">
						<Box className={classes.folderShape}>
							<div className={classes['folder-head']} />
							<div className={classes.folder} />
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
									canDeleted: !deleted,
									canRestore: deleted,
									canEdit: !deleted,
									type: '',
									translations: {}
								}}
								itemTitle={name}
								allowedUserTypes={[]}
								t={t}
								onClickEditButton={handleEditClick}
								onClickDeleteButton={({actionType}) =>
									onDeleteClick({item: folder, actionType: actionType as 'delete' | 'restore'})
								}
								actionsModalSchema={{
									type: 'danger',
									closeLabel: t('close'),
									submitLabel: t('submit')
								}}
							/>
						</Flex>
					</Flex>

					<Text fw={600} className={classes.folderName} title={name} onClick={handleOpenFolder}>
						{displayName}
					</Text>

					<Divider className={classes.divider} />

					<Box className={classes.meta}>
						{(created_by?.full_name || created_at) && (
							<>
								<Text fw={600} size="sm">
									{createdLabel}
								</Text>
								<Text size="sm" c="gray.6">
									{created_by?.full_name && <span>{created_by.full_name} </span>}
									{created_at && (
										<span>
											{formatDateTime({
												locale: locale.toUpperCase() as LanguagesAbbreviations,
												date: new Date(created_at)
											})}
										</span>
									)}
								</Text>
							</>
						)}

						{(updated_by?.full_name || updated_at) && (
							<>
								<Text fw={600} size="sm" mt="xs">
									{updatedLabel}
								</Text>
								<Text size="sm" c="gray.6">
									{(updated_by?.full_name || created_by?.full_name) && (
										<span>{updated_by?.full_name || created_by?.full_name} </span>
									)}
									{updated_at && (
										<span>
											{formatDateTime({
												locale: locale.toUpperCase() as LanguagesAbbreviations,
												date: new Date(updated_at)
											})}
										</span>
									)}
								</Text>
							</>
						)}
					</Box>
				</Flex>
			</KbListPrimaryCard>
			<FolderModal state={{isOpen: isEditModalOpen, folder}} onClose={handleCloseModal} />
		</>
	);
};

export default FolderCard;
