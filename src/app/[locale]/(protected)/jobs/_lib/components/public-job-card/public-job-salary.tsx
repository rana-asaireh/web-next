import {riyalSaudiFs} from '@public/fonts/fonts';
import {PublicJobSalaryProps} from '@jobs/_lib/models/public-job-search.interface';
import {Flex, Stack, Text} from '@mantine/core';
import {isSarSymbol} from '@core-adapter/_lib/utils/general';

const PublicJobSalary = ({
	canDisplay,
	currency,
	range,
	convertedCurrency,
	convertedRange,
	monthLabel,
	notFoundLabel
}: PublicJobSalaryProps): React.ReactNode => {
	if (!canDisplay) {
		return (
			<Text size="sm" fw={500}>
				{notFoundLabel}
			</Text>
		);
	}

	return (
		<Stack gap={0} align="flex-end">
			{range && (
				<Flex align="baseline" gap={4} justify="flex-end">
					<Text
						fw={700}
						size="sm"
						c="primary"
						className={isSarSymbol({value: currency ?? ''}) ? riyalSaudiFs.className : ''}
					>
						{currency}
					</Text>
					<Text fw={700} size="sm" mx={4} c="primary">
						{range}
					</Text>
					<Text size="xs">/ {monthLabel}</Text>
				</Flex>
			)}
			{convertedRange && (
				<Flex align="baseline" gap={4} justify="flex-end">
					<Text
						fw={700}
						size="sm"
						c="primary"
						className={isSarSymbol({value: convertedCurrency ?? ''}) ? riyalSaudiFs.className : ''}
					>
						{convertedCurrency}
					</Text>
					<Text fw={700} size="sm" mx={4} c="primary">
						{convertedRange}
					</Text>
					<Text size="xs">/ {monthLabel}</Text>
				</Flex>
			)}
		</Stack>
	);
};

export default PublicJobSalary;
