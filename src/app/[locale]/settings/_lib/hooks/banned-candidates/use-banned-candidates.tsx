'use client';

import {useLocale, useTranslations} from 'next-intl';
import {
	IBannedCandidate,
	IBannedCandidateList,
	IBannedCandidateListItem
} from '@settings/_lib/models/banned-candidates-interface';
import {BANNED_CANDIDATES_API} from '@settings/_lib/constants/api';
import {getBannedCandidateTableHeadSchema} from '@settings/_lib/utils/banned-candidates-schema';
import {useSearchParams} from 'next/navigation';
import {IKbTableBodyRow, KbListSecondaryCardActions} from '@bloovo/web-core/ui';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {KbTruncatedText} from '@bloovo/web-core/ui';

import {useDisclosure} from '@mantine/hooks';
import React, {useState} from 'react';
import {formatDate, kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {revalidateByBaseApiKeys} from '@core-adapter/_lib/utils/swr';
import useLoggedInUserPermissions from '@users/_lib/hooks/use-logged-in-user-permissions';
import {ADMIN_SETTINGS_PERMISSIONS} from '@settings/_lib/permissions/settings.permissions';
import {Box} from '@mantine/core';

export const useBannedCandidates = (): IBannedCandidate => {
	const t = useTranslations('banned_candidate');
	const [initialValues, setInitialValues] =
		useState<IBannedCandidateListItem>();
	const [
		isLoadingDeleteBannedCandidates,
		setIsLoadingDeleteBannedCandidates
	] = useState<boolean>(false);
	const locale = useLocale();
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	if (!params.get('page')) params.append('page', '1');

	const queryString = params.toString();
	const [isModalOpened, {open: openModal, close: closeModal}] =
		useDisclosure(false);
	const {hasPermission, isAllowedUserTypeToPerformAction} =
		useLoggedInUserPermissions();
	const [
		isDeleteBannedCandidatesModalOpen,
		{
			open: openDeleteBannedCandidatesModal,
			close: closeDeleteBannedCandidatesModal
		}
	] = useDisclosure(false);
	const {
		data: bannedCandidatesData,
		isLoading,
		error: fetchError
	} = useKbFetch<IBannedCandidateList>({
		url: `${BANNED_CANDIDATES_API.GET_BANNED_CANDIDATES_LIST}?${queryString}`
	});
	const bannedCandidatesTableHead = getBannedCandidateTableHeadSchema({t});
	const handleEdit = (item: IBannedCandidateListItem) => {
		setInitialValues(item);
		openModal();
	};

	const getDictionaryTableBodyData = (): IKbTableBodyRow =>
		bannedCandidatesData?.docs?.length
			? bannedCandidatesData?.docs?.map((item) =>
				getDictionaryTableRowData({item})
			)
			: [];
	const getDictionaryTableRowData = ({
		item
	}: {
		item: IBannedCandidateListItem;
	}) => {
		return [
			{
				key: 'candidate_id',
				value: (
					<KbTruncatedText
						textSchema={{maw: 240}}
						tooltipText={item?.candidate_id}
					>
						{item?.candidate_id}
					</KbTruncatedText>
				)
			},
			{
				key: 'end_date',
				value: (
					<KbTruncatedText
						textSchema={{maw: 240}}
						tooltipText={
							item?.end_date
								? formatDate({
									dateString: item?.end_date,
									locale
								})
								: ''
						}
					>
						{item?.end_date
							? formatDate({dateString: item?.end_date, locale})
							: '-'}
					</KbTruncatedText>
				)
			},
			{
				key: 'reason',
				value: (
					<KbTruncatedText
						textSchema={{maw: 400}}
						tooltipText={item?.reason}
					>
						{item?.reason}
					</KbTruncatedText>
				)
			},
			{
				key: 'actions',
				value: (
					<Box maw={90}>
						<KbListSecondaryCardActions
							item={{
								...item,
								canDeleted: true,
								_id: item.candidate_id,
								name: item.candidate_id,
								type: '',
								translations: {}
							}}
							{...ADMIN_SETTINGS_PERMISSIONS.canDeleteEditBannedCandidatesSettings()}
							requiredPermissions={{
								deleteRestore: [],
								edit: [],
								add: []
							}}
							hasPermission={hasPermission}
							t={t}
							isAllowedUserTypeToPerformAction={
								isAllowedUserTypeToPerformAction
							}
							onClickDeleteButton={() =>
								deleteBannedCandidatesItem({
									candidateId: item?._id
								})
							}
							onClickEditButton={() => handleEdit(item)}
						/>
					</Box>
				)
			}
		];
	};

	const deleteBannedCandidatesItem = async ({
		candidateId
	}: {
		candidateId?: string;
	}) => {
		setIsLoadingDeleteBannedCandidates(true);
		try {
			await kbFetch(
				BANNED_CANDIDATES_API.DELETE_BANNED_CANDIDATES_ITEM({
					candidateId
				}),
				{
					method: 'DELETE'
				}
			);
			await revalidateByBaseApiKeys({
				keysToRevalidate: [
					`${BANNED_CANDIDATES_API.GET_BANNED_CANDIDATES_LIST}`
				]
			});
			showSuccessToast({
				title: t('un_banned_updated_successfully'),
				message: ''
			});
		} finally {
			closeDeleteBannedCandidatesModal();
			setIsLoadingDeleteBannedCandidates(false);
		}
	};

	return {
		bannedCandidatesData,
		isLoading,
		error: fetchError,
		bannedCandidatesTableHead,
		tableBody: getDictionaryTableBodyData(),
		isModalOpened,
		closeModal: () => {
			closeModal();
			setInitialValues(undefined);
		},
		openModal,
		initialValues,
		handleEdit,
		isDeleteBannedCandidatesModalOpen,
		openDeleteBannedCandidatesModal,
		closeDeleteBannedCandidatesModal: () => {
			closeDeleteBannedCandidatesModal();
			setInitialValues(undefined);
		},
		deleteBannedCandidatesItem,
		isLoadingDeleteBannedCandidates
	};
};
