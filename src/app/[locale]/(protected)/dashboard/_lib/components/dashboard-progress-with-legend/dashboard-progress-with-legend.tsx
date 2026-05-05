import {ReactNode} from 'react';
import {Group, Progress, Skeleton, Stack} from '@mantine/core';
import useDashboardProgressWithLegend from '@dashboard/_lib/hooks/use-dashboard-progress-with-legned';
import classes from './styles/dashboard.progress-with-legend.module.css';
import {useTranslations} from 'next-intl';
import {KbLegend} from '@bloovo/web-core/ui';
import {IDashboardProgressWithLegendProps} from '@dashboard/_lib/models/dashboard-progress-with-legend.interface';

const DashboardProgressWithLegend = ({
	values,
	legendLabels,
	isLoading
}: IDashboardProgressWithLegendProps): ReactNode => {
	const {getDashboardProgressWidth, sectionAndLabelColor} = useDashboardProgressWithLegend({values: values});
	const t = useTranslations('dashboard');

	return (
		<Stack>
			{!isLoading && (
				<Progress.Root size="1.625rem" radius="md">
					{(values?.length ? values : [0, 0, 0, 0])?.map((value, index) => {
						const colors = sectionAndLabelColor[index];

						if (value === 0) return null;

						const proportionalWidth = getDashboardProgressWidth({value});

						return (
							<Progress.Section
								key={index}
								value={proportionalWidth}
								bg={colors.sectionColor}
								className={classes.progressSection}
								miw="fit-content"
							>
								<Progress.Label c={colors.labelColor} fw="normal" fz="md">
									{value}
								</Progress.Label>
							</Progress.Section>
						);
					})}
				</Progress.Root>
			)}
			{isLoading && <Skeleton height="20px" width="100%" />}
			<Group gap="lg" wrap="wrap" mt="xs">
				{!isLoading &&
					legendLabels?.map((label, index) => {
						const legendBackgroundColor = sectionAndLabelColor[index].sectionColor;
						const labelItemDays = t('item_days', {item: label});

						return (
							<KbLegend
								key={labelItemDays}
								label={labelItemDays}
								background={legendBackgroundColor}
							></KbLegend>
						);
					})}
			</Group>
		</Stack>
	);
};

export default DashboardProgressWithLegend;
