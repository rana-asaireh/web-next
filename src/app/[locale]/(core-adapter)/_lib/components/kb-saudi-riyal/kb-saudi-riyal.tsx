import {riyalSaudiFs} from '@public/fonts/fonts';
import {Flex, Text} from '@mantine/core';
import {useKbSaudiRiyal} from '@core-adapter/_lib/components/kb-saudi-riyal/hooks/use-kb-saudi-riyal';
import {ITranslateFunction} from '@bloovo/web-core/models';

export const KbSaudiRiyal = ({t, label}: {t: ITranslateFunction; label: string}): React.ReactElement => {
	const {isSar, decodedCurrency} = useKbSaudiRiyal();

	if (!isSar) return <div>{decodedCurrency}</div>;

	return (
		<Flex>
			{label && <Text>{t(label)}</Text>}
			<Text className={riyalSaudiFs.className} style={{fontSize: 18}}>
				({decodedCurrency})
			</Text>
		</Flex>
	);
};
