import {useState, useEffect, useCallback} from 'react';
import {
	IPersonalityLevelPercentages,
	ITargetProfilePersonality
} from '@settings/_lib/models/inviews.interface';
import {InviewsPersonalityLevel} from '@settings/_lib/models/inviews.type';
import {INVIEWS_LEVEL} from '@settings/_lib/constants/inviews.constant';

const useInviewsPersonality = ({
	personality,
	initialValue = 50,
	onValueChange
}: {
	personality: ITargetProfilePersonality;
	initialValue?: number;
	onValueChange?: (key: string, value: number) => void;
}): {
	value: number;
	level: InviewsPersonalityLevel;
	handleValueChange: (newValue: number) => void;
} => {
	const [value, setValue] = useState<number>(initialValue);
	const [level, setLevel] = useState<InviewsPersonalityLevel>('level_2');

	useEffect(() => {
		setValue(initialValue);
	}, [initialValue]);

	const getInviewsPersonalityDynamicLevels = ({
		value,
		percentages
	}: {
		value: number;
		percentages: IPersonalityLevelPercentages;
	}): InviewsPersonalityLevel => {
		if (value <= percentages.level_1) return INVIEWS_LEVEL.LOW;
		if (value <= percentages.level_2) return INVIEWS_LEVEL.MID;

		return INVIEWS_LEVEL.HIGH;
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
			onValueChange?.(personality.key as string, newValue);
		},
		[onValueChange, personality.key]
	);

	return {value, level, handleValueChange};
};

export default useInviewsPersonality;
