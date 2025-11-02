import {useState, useEffect, useCallback} from 'react';
import {
	IPersonalityLevelPercentages,
	ITargetProfilePersonality
} from '@settings/_lib/models/inviews.interface';
import {InviewsPersonalityLevel} from '@settings/_lib/models/inviews.type';

const useInviewsPersonality = ({
	personality,
	onValueChange
}: {
	personality: ITargetProfilePersonality;
	onValueChange?: (key: string, value: number) => void;
}): {
	value: number;
	level: InviewsPersonalityLevel;
	handleValueChange: (newValue: number) => void;
} => {
	const [value, setValue] = useState<number>(50);
	const [level, setLevel] = useState<InviewsPersonalityLevel>('level_2');

	const getInviewsPersonalityDynamicLevels = ({
		value,
		percentages
	}: {
		value: number;
		percentages: IPersonalityLevelPercentages;
	}): InviewsPersonalityLevel => {
		if (value <= percentages.level_1) return 'level_1';
		if (value <= percentages.level_2) return 'level_2';

		return 'level_3';
	};

	useEffect(() => {
		setLevel(
			getInviewsPersonalityDynamicLevels({
				value,
				percentages:
					personality.percentages_for_level as IPersonalityLevelPercentages
			})
		);
	}, [value, personality.percentages_for_level]);

	const handleValueChange = useCallback(
		(newValue: number) => {
			setValue(newValue);
			if (onValueChange) {
				onValueChange(personality.key as string, newValue);
			}
		},
		[onValueChange, personality.key]
	);

	return {value, level, handleValueChange};
};

export default useInviewsPersonality;
