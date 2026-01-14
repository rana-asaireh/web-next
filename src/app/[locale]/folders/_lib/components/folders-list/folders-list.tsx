'use client';

import React from 'react';
import {SimpleGrid} from '@mantine/core';
import KbPrimaryListLayout from '@theme/_lib/components/kb-primary-list-layout/kb-primary-list-layout';
import {useFoldersList} from '@folders/_lib/hooks/folders-list/use-folders-list';
import {IFolder} from '@folders/_lib/models/folder.interface';
import {FOLDERS_APIS} from '@folders/_lib/constants/apis';
import {FoldersHeader} from '@folders/_lib/components/folders-list/folders-header';
import {FolderCard} from '@folders/_lib/components/folders-list/folder-card';
import FoldersSkeleton from '@folders/_lib/components/folders-list/folders-skeleton';

export const FoldersList = (): React.ReactElement => {
	const {foldersData, isLoading, error} = useFoldersList();
	const {docs: folders = [], totalDocs, page = 1, pages = 0} = foldersData || {};

	return (
		<KbPrimaryListLayout
			headerSecondaryChildren={<FoldersHeader />}
			isLoading={isLoading}
			error={error}
			page={page}
			pages={pages}
			totalDocs={totalDocs}
			contentLoading={<FoldersSkeleton />}
			numberOfRightActions={2}
			searchResetConfig={{
				keepQueryParams: ['status', 'term'],
				keysToRevalidate: [FOLDERS_APIS.GET_ALL_FOLDERS]
			}}
			customPageKey="page"
		>
			<SimpleGrid cols={{base: 1, sm: 2, md: 3, lg: 4}} spacing="sm">
				{folders.map((folder: IFolder) => (
					<FolderCard key={folder._id} folder={folder} />
				))}
			</SimpleGrid>
		</KbPrimaryListLayout>
	);
};

export default FoldersList;
