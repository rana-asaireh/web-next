import {riyalSaudiFs} from '@public/fonts/fonts';
import {Flex, Text} from '@mantine/core';
import {useKbSaudiRiyal} from '@core-adapter/_lib/components/kb-saudi-riyal/hooks/use-kb-saudi-riyal';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const KbSaudiRiyal = ({t, label}: {t: ITranslateFunction; label: string}): React.ReactElement => {
	const {isCustomSarCurrency, decodedCurrency} = useKbSaudiRiyal();

	return (
		<Flex>
			{label && (
				<Text span fz="md" fw={500}>
					{t(label)}
				</Text>
			)}
			<Text className={isCustomSarCurrency ? riyalSaudiFs.className : ''} fz="md" fw={500}>
				({decodedCurrency})
			</Text>
		</Flex>
	);
};
