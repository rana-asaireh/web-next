'use client';

import React from 'react';
import {Box, CardSection, Divider, Flex, Text} from '@mantine/core';
import {useLocale, useTranslations} from 'next-intl';
import {formatDateTime} from '@bloovo/web-core/utils';
import {KbTruncatedText, IKbListSecondaryCardActions, KbImage} from '@bloovo/web-core/ui';
import {KbListSecondaryCardActions} from '@core-adapter/_lib/components/kb-list-secondary-card-actions/kb-list-secondary-card-actions';
import {KbListPrimaryCard} from '@core-adapter/_lib/components/kb-list-primary-card/kb-list-primary-card';
import {KbLink} from '@core-adapter/_lib/components/kb-link/kb-link';
import {IFolderCardProps} from '@folders/_lib/models/folder.interface';
import {FOLDERS_PERMISSIONS} from '@folders/_lib/permissions/folder.permissions';
import {Locale} from '@/i18n/i18n-config';
import {LanguagesAbbreviations} from '@bloovo/web-core/models';
import {FolderModal} from '@folders/_lib/components/folders-list/folder-modal';
import {useFolderCardActions} from '@folders/_lib/hooks/folders-list/use-folder-card-actions';
import Folder from '@public/images/folder.svg';

export const FolderCard = ({folder}: IFolderCardProps): React.ReactElement => {
	const {handleClickEdit, handleClickDeleteOrRestore, modalState, handleCloseModal} = useFolderCardActions({folder});
	const t = useTranslations('folders');
	const locale = useLocale() as Locale;
	const {name = '', created_at, updated_at, created_by, updated_by, deleted, _id} = folder;
	const createdLabel = created_by?.full_name ? t('created_by') : t('created_at');
	const updatedLabel = updated_by?.full_name ? t('last_modified_by') : t('last_modified_at');
	const [hovered, setHovered] = React.useState(false);

	return (
		<>
			<KbListPrimaryCard>
				<Flex direction="column" gap="xs" style={{cursor: 'default'}}>
					<Flex justify="space-between" align="flex-start">
						<Box w={50} style={{display: 'flex', alignItems: 'flex-start'}}>
							<KbImage schema={{src: Folder, alt: 'Folder', unoptimized: true}} />
						</Box>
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
					{/* <KbLink href={FOLDER_ROUTES.FOLDER_DETAILS_ANGULAR(_id, 'active_complete')} underline="hover"> */}
					{/* <Box component="span" style={{display: 'inline-block', maxWidth: '100%'}}> */}
					{/* <KbTruncatedText tooltipText={name} textSchema={{fw: 600}}>
								{name}
							</KbTruncatedText> */}
					{/* </Box> */}
					{/* </KbLink> */}
					{/* </Flex> */}
					<Box
						style={{display: 'inline-flex', maxWidth: '100%'}}
						onMouseEnter={() => setHovered(true)}
						onMouseLeave={() => setHovered(false)}
					>
						<KbLink href={`/admin/talent-acquisition/folders/folder/${_id}?status=active_complete`}>
							<Box
								style={{
									textDecoration: hovered ? 'underline' : 'none',
									display: 'inline-block',
									width: '100%'
								}}
							>
								<KbTruncatedText tooltipText={name} textSchema={{fw: 600}}>
									{name}
								</KbTruncatedText>
							</Box>
						</KbLink>
					</Box>
					<CardSection inheritPadding={false}>
						<Divider color="gray.3" mb="sm" />
					</CardSection>
					{/* <Flex direction="column" gap="xs" style={{cursor: 'default'}}> */}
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
				</Flex>
			</KbListPrimaryCard>
			<FolderModal state={modalState} onClose={handleCloseModal} />
		</>
	);
};

export default FolderCard;
