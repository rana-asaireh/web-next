import React, {useMemo, useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {useLocale, useTranslations} from 'next-intl';
import {OFFER_API_LINKS, SALARY_RANGE_API} from '@settings/_lib/constants/api';
import {
	ISalaryRange,
	ISalaryRangeQuery,
	ISalaryRangesList,
	ISalaryRangesReturns,
	ISalaryScaleLevel
} from '@settings/_lib/models/offer-settings/salary-range.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getSalaryRangeTableHeadSchema} from '@settings/_lib/utils/offer-settings/salary-range/salary-range-schema';
import {KbCardActionButton, KbTruncatedText} from '@bloovo/web-core/ui';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {Flex} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {IconChartLine, IconPencilMinus, IconTrash} from '@tabler/icons-react';
import {SETTINGS_OFFERS_PERMISSIONS} from '@settings/_lib/permissions/settings.offers.permissions';
import KbProtected from '@core-adapter/_lib/components/kb-protected/kb-protected';
import {useDisclosure} from '@mantine/hooks';

export const useSalaryRanges = (): ISalaryRangesReturns => {
	const t = useTranslations();
	const searchParams = useSearchParams();
	const [isDeleteModalOpened, {open: onOpenDeleteModal, close: onCloseDeleteModal}] = useDisclosure(false);
	const [isCreateModalOpened, {open: onOpenCreateModal, close: onCloseCreateModal}] = useDisclosure(false);
	const [isPositionModalOpened, {open: onOpenPositionModal, close: onClosePositionModal}] = useDisclosure(false);
	const currentLang = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const [selectedSalaryRange, setSelectedSalaryRange] = useState<ISalaryRange | undefined>();

	const searchQuery: ISalaryRangeQuery = useMemo(
		() => ({
			page: Number(searchParams.get('page')) || 1,
			unit_name: searchParams.get('term') || '',
			range_from: Number(searchParams.get('range_from')) || 0,
			range_to: Number(searchParams.get('range_to')) || 999999999
		}),
		[searchParams]
	);

	const {data: salaryScaleLevels, isLoading: levelsLoading} = useKbFetch<ISalaryScaleLevel[]>({
		url: OFFER_API_LINKS.OFFER_LETTERS_SALARY_SCALE_LEVELS
	});

	const processedLevels = useMemo(() => {
		if (!salaryScaleLevels) return [];

		return salaryScaleLevels.map((level) => ({
			...level,
			units: level.units.map((unit) => ({
				...unit,
				name: unit?.translations?.[currentLang]?.name || unit.name
			}))
		}));
	}, [salaryScaleLevels, currentLang]);

	const {data: salaryRangesData, isLoading: rangesLoading} = useKbFetch<ISalaryRangesList>({
		url: `${SALARY_RANGE_API.GET_SALARY_RANGES_LIST}?${searchQuery}`
	});

	const salaryRangeTableHead = useMemo(
		() => getSalaryRangeTableHeadSchema({t, salaryScaleLevels}),
		[salaryScaleLevels, t]
	);
	const tableBody = useMemo(() => {
		if (!salaryRangesData?.docs?.length || !processedLevels?.length || !salaryRangeTableHead?.length) return [];
		const rows =
			salaryRangesData?.docs?.map((item) => {
				return salaryRangeTableHead?.map((header) => {
					const unit = item.units.find((u) => u.level.name === header.value);
					if (header.key === 'actions') {
						return {
							key: header.value,
							value: (
								<Flex gap="sm">
									<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()}>
										<KbCardActionButton
											color={LAYOUT_COLORS.HEADING}
											icon={IconChartLine}
											onClick={() => {
												onOpenPositionModal();
												setSelectedSalaryRange(item);
											}}
										/>
									</KbProtected>
									<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()}>
										<KbCardActionButton
											color={LAYOUT_COLORS.HEADING}
											icon={IconPencilMinus}
											onClick={() => {
												openAddModal();
												setSelectedSalaryRange(item);
											}}
										/>
									</KbProtected>
									<KbProtected {...SETTINGS_OFFERS_PERMISSIONS.canCreateDynamicDocumentsSettings()}>
										<KbCardActionButton
											color={LAYOUT_COLORS.DANGER_COLOR}
											icon={IconTrash}
											onClick={() => {
												setSelectedSalaryRange(item);
												onOpenDeleteModal();
											}}
										/>
									</KbProtected>
								</Flex>
							)
						};
					} else {
						return {
							key: header.value,
							value: (
								<KbTruncatedText textSchema={{w: 150}} tooltipText={unit ? unit.name : ''}>
									{unit ? unit.name : ''}
								</KbTruncatedText>
							)
						};
					}
				});
			}) || [];

		return rows || [];
	}, [salaryRangesData, processedLevels, salaryRangeTableHead]);

	// Modal handlers
	const openAddModal = () => {
		onOpenCreateModal();
		setSelectedSalaryRange(undefined);
	};

	return {
		salaryRangesData,
		salaryRangeTableHead,
		tableBody: tableBody || [],
		isLoading: levelsLoading || rangesLoading,
		selectedSalaryRange,
		openAddModal,
		onCloseDeleteModal,
		isDeleteModalOpened,
		onCloseCreateModal,
		isCreateModalOpened,
		setSelectedSalaryRange,
		onClosePositionModal,
		isPositionModalOpened
	};
};
