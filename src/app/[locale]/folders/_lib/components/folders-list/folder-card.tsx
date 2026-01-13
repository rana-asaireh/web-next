'use client';

import React from 'react';
import {Box, Divider, Flex, Text, ThemeIcon} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {IconFolder} from '@tabler/icons-react';
import {formatDateTime} from '@bloovo/web-core/utils';
import {KbTruncatedText, IKbListSecondaryCardActions} from '@bloovo/web-core/ui';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {IFolderCardProps} from '@folders/_lib/models/folders-list.interface';
import {FOLDERS_PERMISSIONS} from '@folders/_lib/permissions/folders-list.permissions';
import {FOLDER_ROUTES} from '@folders/_lib/constants/routes.constants';
import {Locale} from '@/i18n/i18n-config';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {FolderModal} from '@folders/_lib/components/folders-list/folder-modal';
import {useFolderCardActions} from '@folders/_lib/components/folders-list/hooks/use-folder-card-actions';

export const FolderCard = ({folder}: IFolderCardProps): React.ReactElement => {
	const {handleClickEdit, handleClickDeleteOrRestore, modalState, handleCloseModal} = useFolderCardActions({folder});
	const t = useTranslations('folders');
	const locale = useLocale() as Locale;
	const {name, created_at, updated_at, created_by, updated_by, deleted, _id} = folder;

	const createdLabel = created_by?.full_name ? t('created_by') : t('created_at');
	const updatedLabel = updated_by?.full_name ? t('last_modified_by') : t('last_modified_at');

	return (
		<>
			<KbListPrimaryCard>
				<Flex direction="column" gap="xs" style={{cursor: 'default'}}>
					<Flex justify="space-between" align="flex-start">
						<ThemeIcon size={60} radius="md" variant="filled" color="primary" mb="sm">
							<IconFolder size={50} />
						</ThemeIcon>
						<Flex gap={4}>
							<KbListSecondaryCardActions
								requiredPermissions={{
									add: [],
									edit: FOLDERS_PERMISSIONS.canUpdateFolder().requiredPermissions!,
									deleteRestore: FOLDERS_PERMISSIONS.canDeleteFolder().requiredPermissions!
								}}
								item={
									{
										...folder,
										canDeleted: !deleted,
										canRestore: deleted
									} as unknown as IKbListSecondaryCardActions['item']
								}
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

					<>
						<style>{`
							.folderName-${_id}:hover * {
								text-decoration: underline;
								text-decoration-color: black;
								text-decoration-thickness: 1.5px;
								text-underline-offset: 4px;
							}
						`}</style>
						<KbLink href={FOLDER_ROUTES.FOLDER_DETAILS_ANGULAR(_id, 'active_complete')} underline="hover">
							<Box
								className={`folderName-${_id}`}
								style={{
									maxWidth: '100%',
									overflow: 'hidden',
									textOverflow: 'ellipsis',
									whiteSpace: 'nowrap',
									display: 'inline-block',
									fontSize: 'calc((var(--mantine-font-size-md) + var(--mantine-font-size-lg)) / 2)',
									transform: 'translateY(-0.3em)'
								}}
							>
								<KbTruncatedText tooltipText={name} textSchema={{fw: 600}}>
									{name || ''}
								</KbTruncatedText>
							</Box>
						</KbLink>
					</>

					<Divider color="gray.3" mx={-16} mb="sm" w="calc(100% + 2 * var(--mantine-spacing-md))" />

					<Box fz="sm">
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
			<FolderModal state={modalState} onClose={handleCloseModal} />
		</>
	);
};

export default FolderCard;
