'use client';

import React, {useState} from 'react';
import {SimpleGrid, Skeleton, Stack} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useFoldersList} from '@folders/_lib/hooks/folders-list/use-folders-list';
import {IFolder} from '@folders/_lib/models/folders-list.interface';
import {FOLDERS_APIS} from '@folders/_lib/constants/apis';
import {FoldersHeader} from '@folders/_lib/components/folders-list/folders-header';
import {FolderCard} from '@folders/_lib/components/folders-list/folder-card';
import {FolderModal} from '@folders/_lib/components/folders-list/folder-modal';
import {useFolderCardActions} from '@folders/_lib/hooks/folders-list/use-folder-card-actions';

const FoldersSkeleton = (): React.ReactElement => {
	return (
		<SimpleGrid cols={{base: 1, sm: 2, md: 3, lg: 4}} spacing="md">
			{Array.from({length: 8}).map((_, index) => (
				<Stack key={index} gap="xs">
					<Skeleton height={24} radius="sm" />
					<Skeleton height={80} radius="md" />
				</Stack>
			))}
		</SimpleGrid>
	);
};

export const FoldersList = (): React.ReactElement => {
	const {foldersData, isLoading, error} = useFoldersList();
	const {docs: folders = [], totalDocs, page = 1, limit = 1} = foldersData || {};
	const totalPages = foldersData && totalDocs && limit ? Math.ceil(totalDocs / limit) : 0;

	// With keepPreviousData: true, when navigating via sidebar, foldersData exists (cached) even when isLoading is true
	// KbPrimaryListLayout condition: if (isLoading && !totalDocs) show full page loader
	// Solution: When foldersData exists (cached), if totalDocs is 0, pass 1 to prevent full page loader during revalidation
	// but pass actual totalDocs (0) when !isLoading to allow empty state to show
	// If foldersData is undefined (no cache), pass totalDocs as-is (undefined triggers full page loader on direct URL entry)
	const totalDocsValue =
		foldersData !== undefined
			? isLoading && totalDocs === 0
				? 1 // Prevent full page loader when revalidating with cached empty data
				: (totalDocs ?? 0) // Allow empty state when !isLoading
			: totalDocs; // No cache: use actual totalDocs (undefined triggers full page loader)

	const {handleDeleteOrRestore} = useFolderCardActions();

	const [modalState, setModalState] = useState<{
		isOpen: boolean;
		folder?: IFolder;
	}>({isOpen: false});

	const handleEditClick = ({item}: {item: IFolder}) => {
		setModalState({isOpen: true, folder: item});
	};

	const onClickCreateButton = () => {
		setModalState({isOpen: true, folder: undefined});
	};

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<FoldersHeader onClickCreateButton={onClickCreateButton} />}
			isLoading={isLoading}
			error={error}
			page={page}
			pages={totalPages}
			totalDocs={totalDocsValue}
			contentLoading={<FoldersSkeleton />}
			numberOfCards={folders.length || 8}
			numberOfRightActions={2}
			searchResetConfig={{
				keysToRevalidate: [FOLDERS_APIS.GET_ALL]
			}}
			searchCustomConfigs={{customSearchKey: 'term'}}
			customPageKey="page"
		>
			<FolderModal state={modalState} onClose={() => setModalState({isOpen: false})} />
			<Stack mt="sm">
				<SimpleGrid cols={{base: 1, sm: 2, md: 3, lg: 4}} spacing="sm">
					{folders.map((folder: IFolder) => (
						<FolderCard
							key={folder._id}
							folder={folder}
							onEditClick={handleEditClick}
							onDeleteClick={handleDeleteOrRestore}
						/>
					))}
				</SimpleGrid>
			</Stack>
		</KbPrimaryListLayout>
	);
};

export default FoldersList;
