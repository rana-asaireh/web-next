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
import {IKbTableBodyRow, KbCardActionButton} from '@bloovo/web-core/ui';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconPencilMinus, IconTrash} from '@tabler/icons-react';
import {Flex} from '@mantine/core';
import {useDisclosure} from '@mantine/hooks';
import {useState} from 'react';
import {formatDate, kbFetch, showSuccessToast} from '@bloovo/web-core/utils';
import {mutate} from 'swr';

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
	const queryString = searchParams.toString();
	const [isModalOpened, {open: openModal, close: closeModal}] =
		useDisclosure(false);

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
	const handleDelete = (item: IBannedCandidateListItem) => {
		setInitialValues(item);
		openDeleteBannedCandidatesModal();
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
						tooltipText={item?.end_date}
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
						textSchema={{maw: 240}}
						tooltipText={item?.reason}
					>
						{item?.reason}
					</KbTruncatedText>
				)
			},
			{
				key: 'action',
				value: (
					<Flex wrap="nowrap" gap="sm" justify="flex-end">
						<KbCardActionButton
							color={LAYOUT_COLORS.HEADING}
							icon={IconPencilMinus}
							onClick={() => handleEdit(item)}
							wrapperSize="35px"
						/>
						<KbCardActionButton
							color={LAYOUT_COLORS.DANGER_4}
							icon={IconTrash}
							onClick={() => handleDelete(item)}
							wrapperSize="35px"
						/>
					</Flex>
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
			await mutate(
				`${BANNED_CANDIDATES_API.GET_BANNED_CANDIDATES_LIST}${queryString}`
			);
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
