import React, {useMemo, useState} from 'react';
import {useSearchParams} from 'next/navigation';
import {useLocale, useTranslations} from 'next-intl';
import {OFFER_API_LINKS, SALARY_RANGE_API} from '@settings/_lib/constants/api';
import {
	ISalaryRange,
	ISalaryRangesList,
	ISalaryRangesReturns,
	ISalaryScaleLevel
} from '@settings/_lib/models/offer-settings/salary-range.interface';
import useKbFetch from '@core-adapter/_lib/hooks/use-kb-fetch';
import {getSalaryRangeTableHeadSchema} from '@settings/_lib/utils/offer-settings/salary-range/salary-range-schema';
import {KbTruncatedText} from '@bloovo/web-core/ui';
import {LANGUAGES_ABBREVIATION} from '@bloovo/web-core/models';
import {useDisclosure} from '@mantine/hooks';
import {SalaryRangeAction} from '@settings/_lib/components/salary-range/salary-range-action';
import {useWebsiteSettings} from '@settings/_lib/hooks/use-website-settings';

export const useSalaryRanges = (): ISalaryRangesReturns => {
	const t = useTranslations('salary_range');
	const [isDeleteModalOpened, {open: onOpenDeleteModal, close: onCloseDeleteModal}] = useDisclosure(false);
	const [isCreateModalOpened, {open: onOpenCreateModal, close: onCloseCreateModal}] = useDisclosure(false);
	const [isPositionModalOpened, {open: onOpenPositionModal, close: onClosePositionModal}] = useDisclosure(false);
	const currentLang = useLocale().toUpperCase() as LANGUAGES_ABBREVIATION;
	const [selectedSalaryRange, setSelectedSalaryRange] = useState<ISalaryRange>();
	const {settings} = useWebsiteSettings();
	const symbol = settings?.default_currency?.symbol || '';
	const searchParams = useSearchParams();
	const params = new URLSearchParams(searchParams);
	// const rangeFrom = params.get('range_from');
	// const rangeTo = params.get('range_to');
	// if (!params.get('page')) params.append('page', '1');
	// if (rangeFrom) params.append('range_from', rangeFrom);
	// if (rangeTo) params.append('range_to', rangeTo);
	const queryString = params.toString();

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
		url: `${SALARY_RANGE_API.GET_SALARY_RANGES_LIST}?${queryString}`
	});

	const salaryRangeTableHead = getSalaryRangeTableHeadSchema({t, salaryScaleLevels, symbol});

	const openAddModal = () => {
		setSelectedSalaryRange(undefined);
		onOpenCreateModal();
	};
	const deleteSalaryRange = ({item}: {item: ISalaryRange}) => {
		setSelectedSalaryRange(item);
		onOpenDeleteModal();
	};
	const editSalaryRange = ({item}: {item: ISalaryRange}) => {
		onOpenCreateModal();
		setSelectedSalaryRange(item);
	};
	const positionSalaryRange = ({item}: {item: ISalaryRange}) => {
		setSelectedSalaryRange(item);
		onOpenPositionModal();
	};
	const tableBody = () => {
		if (!salaryRangesData?.docs?.length || !processedLevels?.length || !salaryRangeTableHead?.length) return [];
		const rows =
			salaryRangesData?.docs?.map((item) => {
				return salaryRangeTableHead?.map((header) => {
					const unit = item.units.find((u) => u.level.name === header.value);

					return {
						key: header.value,
						value:
							header.key === 'actions' ? (
								<SalaryRangeAction
									item={item}
									deleteSalaryRange={deleteSalaryRange}
									editSalaryRange={editSalaryRange}
									positionSalaryRange={positionSalaryRange}
								/>
							) : header.key === 'range' ? (
								<KbTruncatedText
									textSchema={{w: 150}}
									tooltipText={`${item?.range_from} - ${item?.range_to}`}
								>
									{item?.range_from} - {item?.range_to}
								</KbTruncatedText>
							) : (
								<KbTruncatedText textSchema={{w: 150}} tooltipText={unit ? unit.name : ''}>
									{unit ? unit.name : ''}
								</KbTruncatedText>
							)
					};
				});
			}) || [];

		return rows || [];
	};

	return {
		salaryRangesData,
		salaryRangeTableHead,
		tableBody: tableBody() || [],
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
