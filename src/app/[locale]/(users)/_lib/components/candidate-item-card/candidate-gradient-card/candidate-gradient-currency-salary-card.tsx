import React, {ReactNode} from 'react';
import {Flex, Text} from '@mantine/core';
import {LAYOUT_COLORS} from '@bloovo/web-core/theme';
import {riyalSaudiFs} from '@public/fonts/fonts';
import {useKbCurrencyDisplay} from '@core-adapter/_lib/components/kb-currency-display/hooks/use-kb-currency-display';
import {ICurrency} from '@settings/_lib/models/website-settings.interface';
import CandidateGradientCard from '@users/_lib/components/candidate-item-card/candidate-gradient-card/candidate-gradient-card';

const CandidateGradientCurrencySalaryCard = ({
	label,
	candidateCurrencySalary
}: {
	label: string;
	candidateCurrencySalary: {
		expectedMonthlySalary?: number;
		expectedMonthlySalaryToSysCurrency?: number;
		preferredCurrency?: ICurrency;
	};
}): ReactNode => {
	const {expectedMonthlySalary, expectedMonthlySalaryToSysCurrency, preferredCurrency} =
		candidateCurrencySalary || {};
	const {decodedCurrency, isCustomSarCurrency} = useKbCurrencyDisplay({
		currency: preferredCurrency
	});

	const {decodedCurrency: defaultCurrency, isCustomSarCurrency: isCustomSarDefaultCurrency} = useKbCurrencyDisplay(
		{}
	);

	return (
		<CandidateGradientCard label={label}>
			<Flex justify="flex-end" wrap="wrap" gap="xs">
				<Text fw="500" c={LAYOUT_COLORS.HEADING} className={isCustomSarCurrency ? riyalSaudiFs.className : ''}>
					{expectedMonthlySalary ? `${decodedCurrency} ${expectedMonthlySalary}` : '-'}
				</Text>
				{expectedMonthlySalaryToSysCurrency && decodedCurrency !== defaultCurrency && (
					<Text fw="500" fz={13} fs="italic" c={LAYOUT_COLORS.SUB_HEADING}>
						<Text component="span" className={isCustomSarDefaultCurrency ? riyalSaudiFs.className : ''}>
							({defaultCurrency})
						</Text>
						{expectedMonthlySalaryToSysCurrency}
					</Text>
				)}
			</Flex>
		</CandidateGradientCard>
	);
};

export default CandidateGradientCurrencySalaryCard;
